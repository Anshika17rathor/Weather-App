import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getWeatherByCity } from './services/weatherAPI';
import { useTheme } from './hooks/useTheme';
import ThemeToggle from './components/ThemeToggle';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ErrorDisplay from './components/ErrorDisplay';
import './styles/globals.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isDark, toggleTheme } = useTheme();
  
  const headerRef = useRef(null);
  const mainRef = useRef(null);

  useEffect(() => {
    // Initial animations
    const tl = gsap.timeline();
    
    tl.fromTo(headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
    .fromTo(mainRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    );

    // Scroll-triggered animations
    ScrollTrigger.create({
      trigger: mainRef.current,
      start: "top 80%",
      end: "bottom 20%",
      onEnter: () => {
        gsap.to(mainRef.current, {
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out"
        });
      },
      onLeave: () => {
        gsap.to(mainRef.current, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    setWeather(null); // Clear previous weather data
    
    try {
      const weatherData = await getWeatherByCity(city);
      setWeather(weatherData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    if (weather?.name) {
      handleSearch(weather.name);
    }
  };

  return (
    <div className="App" style={{ minHeight: '100vh', paddingBottom: '50px' }}>
      <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
      
      <header 
        ref={headerRef}
        style={{
          textAlign: 'center',
          padding: '80px 20px 60px',
          background: isDark 
            ? 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'
            : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
        }}
      >
        <div className="container">
          <h1 
            className="gradient-text"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 'bold',
              marginBottom: '16px',
              letterSpacing: '-0.02em'
            }}
          >
            Weather Dashboard
          </h1>
          <p 
            style={{
              fontSize: '1.2rem',
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              margin: '0 auto'
            }}
          >
            Get real-time weather information for any city worldwide
          </p>
        </div>
      </header>

      <main ref={mainRef} className="container">
        <SearchBar onSearch={handleSearch} loading={loading} />
        
        {error && (
          <ErrorDisplay error={error} onRetry={handleRetry} />
        )}
        
        {weather && !error && (
          <WeatherCard weather={weather} />
        )}
        
        {!weather && !error && !loading && (
          <div 
            className="glass-card welcome-message"
            style={{
              padding: '40px',
              textAlign: 'center',
              maxWidth: '500px',
              margin: '0 auto',
              zIndex: -1,
              position: 'relative'
            }}
          >
            <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>
              Start Your Weather Search
            </h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Enter any city name to view current weather conditions
            </p>
          </div>
        )}
      </main>

      <footer 
        style={{
          textAlign: 'center',
          padding: '40px 20px',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem'
        }}
      >
        <div className="container">
          <p>Powered by OpenWeather API</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
import React, { useRef, useEffect } from 'react';
import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, Thermometer, Eye } from 'lucide-react';
import { gsap } from 'gsap';

const WeatherCard = ({ weather }) => {
  const cardRef = useRef(null);
  const iconRef = useRef(null);
  const tempRef = useRef(null);
  const statsRef = useRef(null);

  const getWeatherIcon = (condition) => {
    const iconMap = {
      'clear sky': Sun,
      'few clouds': Cloud,
      'scattered clouds': Cloud,
      'broken clouds': Cloud,
      'shower rain': CloudRain,
      'rain': CloudRain,
      'thunderstorm': CloudRain,
      'snow': CloudSnow,
      'mist': Cloud
    };
    
    const IconComponent = iconMap[condition.toLowerCase()] || Cloud;
    return <IconComponent size={80} />;
  };

  useEffect(() => {
    if (weather) {
      const tl = gsap.timeline();
      
      tl.fromTo(cardRef.current,
        { scale: 0, rotation: -10, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }
      )
      .fromTo(iconRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "bounce.out" },
        "-=0.3"
      )
      .fromTo(tempRef.current,
        { scale: 0 },
        { scale: 1, duration: 0.4, ease: "back.out(1.7)" },
        "-=0.2"
      )
      .fromTo(statsRef.current.children,
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3, stagger: 0.1 },
        "-=0.2"
      );

      // Floating animation for icon
      gsap.to(iconRef.current, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });
    }
  }, [weather]);

  if (!weather) return null;

  const { name, main, weather: weatherData, wind, visibility } = weather;
  const condition = weatherData[0];

  return (
    <div 
      ref={cardRef}
      className="glass-card weather-card"
      style={{
        padding: '40px',
        textAlign: 'center',
        maxWidth: '600px',
        margin: '0 auto 40px',
        position: 'relative',
        zIndex: 1,
        background: `linear-gradient(135deg, ${
          condition.main === 'Clear' ? '#FFD700, #FFA500' :
          condition.main === 'Rain' ? '#4A90E2, #357ABD' :
          condition.main === 'Clouds' ? '#87CEEB, #4682B4' :
          '#667eea, #764ba2'
        })`
      }}
    >
      <div style={{ marginBottom: '20px' }}>
        <h2 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '8px' }}>
          {name}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', textTransform: 'capitalize' }}>
          {condition.description}
        </p>
      </div>

      <div ref={iconRef} style={{ margin: '30px 0', color: 'white' }}>
        {getWeatherIcon(condition.description)}
      </div>

      <div ref={tempRef} style={{ marginBottom: '30px' }}>
        <div style={{ fontSize: '4rem', fontWeight: 'bold', color: 'white' }}>
          {Math.round(main.temp)}°C
        </div>
        <div style={{ color: 'rgba(255,255,255,0.8)' }}>
          Feels like {Math.round(main.feels_like)}°C
        </div>
      </div>

      <div 
        ref={statsRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '20px',
          marginTop: '30px'
        }}
      >
        <div className="stat-item">
          <Droplets size={24} color="rgba(255,255,255,0.8)" />
          <div style={{ color: 'white', fontWeight: '600', marginTop: '8px' }}>
            {main.humidity}%
          </div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
            Humidity
          </div>
        </div>

        <div className="stat-item">
          <Wind size={24} color="rgba(255,255,255,0.8)" />
          <div style={{ color: 'white', fontWeight: '600', marginTop: '8px' }}>
            {wind.speed} m/s
          </div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
            Wind Speed
          </div>
        </div>

        <div className="stat-item">
          <Thermometer size={24} color="rgba(255,255,255,0.8)" />
          <div style={{ color: 'white', fontWeight: '600', marginTop: '8px' }}>
            {main.pressure} hPa
          </div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
            Pressure
          </div>
        </div>

        <div className="stat-item">
          <Eye size={24} color="rgba(255,255,255,0.8)" />
          <div style={{ color: 'white', fontWeight: '600', marginTop: '8px' }}>
            {Math.round(visibility / 1000)} km
          </div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
            Visibility
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
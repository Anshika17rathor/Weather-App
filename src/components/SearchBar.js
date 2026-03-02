import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin } from 'lucide-react';
import { gsap } from 'gsap';

const SearchBar = ({ onSearch, loading }) => {
  const [city, setCity] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  const popularCities = [
    'London, England, UK', 'Paris, Île-de-France, France', 'Tokyo, Tokyo, Japan', 'New York, New York, USA', 
    'Mumbai, Maharashtra, India', 'Delhi, Delhi, India', 'Bhopal, Madhya Pradesh, India', 
    'Bangalore, Karnataka, India', 'Chennai, Tamil Nadu, India', 'Kolkata, West Bengal, India', 
    'Hyderabad, Telangana, India', 'Pune, Maharashtra, India', 'Ahmedabad, Gujarat, India', 
    'Jaipur, Rajasthan, India', 'Lucknow, Uttar Pradesh, India'
  ];

  useEffect(() => {
    gsap.fromTo(searchRef.current, 
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)" }
    );
  }, []);

  useEffect(() => {
    if (city.length > 0) {
      const filtered = popularCities.filter(c => 
        c.toLowerCase().startsWith(city.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0 && city !== filtered[0]);
    } else {
      setShowSuggestions(false);
    }
  }, [city]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      gsap.to(searchRef.current, {
        scale: 0.98,
        duration: 0.1,
        yoyo: true,
        repeat: 1
      });
      onSearch(city.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    const cityName = suggestion.split(',')[0]; // Extract city name only for API call
    setCity(cityName);
    setShowSuggestions(false);
    setTimeout(() => onSearch(cityName), 100);
  };

  const handleFocus = () => {
    gsap.to(inputRef.current, {
      scale: 1.02,
      duration: 0.2,
      ease: "power2.out"
    });
  };

  const handleBlur = () => {
    gsap.to(inputRef.current, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    });
    setTimeout(() => setShowSuggestions(false), 300);
  };

  return (
    <div ref={searchRef} className="search-container" style={{ marginBottom: '40px', position: 'relative', zIndex: 100000 }}>
      <form onSubmit={handleSubmit} className="search-form">
        <div 
          ref={inputRef}
          className="glass-card search-input-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '16px 20px',
            gap: '12px',
            maxWidth: '500px',
            margin: '0 auto'
          }}
        >
          <MapPin size={20} color="var(--text-secondary)" />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search city..."
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={loading}
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              fontSize: '16px',
              outline: 'none'
            }}
          />
          <button
            type="submit"
            disabled={loading || !city.trim()}
            className="btn btn-primary"
            style={{
              padding: '8px 16px',
              minWidth: '80px',
              justifyContent: 'center'
            }}
          >
            {loading ? (
              <div className="loading-spinner" style={{ width: '16px', height: '16px' }} />
            ) : (
              <Search size={16} />
            )}
          </button>
        </div>
      </form>
      
      {showSuggestions && (
        <div 
          ref={suggestionsRef}
          className="glass-card suggestions"
          style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: '500px',
            marginTop: '8px',
            padding: '8px 0',
            zIndex: 99999,
            background: 'var(--bg-secondary)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
          }}
        >
          {suggestions.map((suggestion, index) => (
            <div
              key={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
              style={{
                padding: '12px 20px',
                cursor: 'pointer',
                color: 'var(--text-primary)',
                transition: 'background 0.2s',
                borderRadius: '8px',
                margin: '0 8px'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'var(--border-color)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
              }}
            >
              <MapPin size={16} style={{ display: 'inline', marginRight: '8px' }} />
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
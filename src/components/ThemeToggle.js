import React, { useRef, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { gsap } from 'gsap';

const ThemeToggle = ({ isDark, onToggle }) => {
  const toggleRef = useRef(null);
  const iconRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.to(iconRef.current, {
      rotation: 360,
      duration: 0.5,
      ease: "back.out(1.7)"
    });
  }, [isDark]);

  const handleClick = () => {
    gsap.to(toggleRef.current, {
      scale: 0.9,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut"
    });
    onToggle();
  };

  return (
    <button
      ref={toggleRef}
      onClick={handleClick}
      className="theme-toggle glass-card"
      style={{
        padding: '12px',
        background: isDark ? 'var(--secondary-gradient)' : 'var(--primary-gradient)',
        border: 'none',
        cursor: 'pointer',
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1000
      }}
    >
      <div ref={iconRef}>
        {isDark ? <Sun size={20} color="white" /> : <Moon size={20} color="white" />}
      </div>
    </button>
  );
};

export default ThemeToggle;
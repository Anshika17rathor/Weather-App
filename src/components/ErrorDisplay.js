import React, { useRef, useEffect } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { gsap } from 'gsap';

const ErrorDisplay = ({ error, onRetry }) => {
  const errorRef = useRef(null);

  useEffect(() => {
    if (error) {
      gsap.fromTo(errorRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
      );
    }
  }, [error]);

  if (!error) return null;

  return (
    <div 
      ref={errorRef}
      className="glass-card error-display"
      style={{
        padding: '30px',
        textAlign: 'center',
        maxWidth: '500px',
        margin: '0 auto',
        background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
        color: 'white'
      }}
    >
      <AlertCircle size={48} style={{ marginBottom: '16px' }} />
      <h3 style={{ marginBottom: '12px', fontSize: '1.2rem' }}>
        Oops! Something went wrong
      </h3>
      <p style={{ marginBottom: '20px', opacity: 0.9 }}>
        {error}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn"
          style={{
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.3)'
          }}
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorDisplay;
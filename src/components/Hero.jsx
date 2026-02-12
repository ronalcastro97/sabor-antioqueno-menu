import { useEffect, useState } from 'react';
import './Hero.css';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <header className={`hero ${loaded ? 'hero--loaded' : ''}`}>
      {/* Decorative corner ornaments */}
      {['tl', 'tr', 'bl', 'br'].map((pos) => (
        <div key={pos} className={`ornament ornament-${pos}`}>
          <svg viewBox="0 0 100 100">
            <path
              d="M0 0 Q50 0 50 50 Q50 0 100 0 L100 5 Q55 5 52 48 Q48 5 0 5Z"
              opacity="0.6"
            />
            <path d="M0 10 Q45 12 48 50 Q42 12 0 15Z" opacity="0.3" />
          </svg>
        </div>
      ))}

      <div className="hero-content">
        <div className="hero-divider-top">
          <span />
          <div className="diamond" />
          <span />
        </div>

        <p className="hero-subtitle-top">Restaurante</p>
        <h1 className="hero-title">
          Sabor
          <br />
          Antioqueño
        </h1>
        <p className="hero-subtitle">Tradición y Sabor de Nuestra Tierra</p>

        <div className="hero-divider-bottom">
          <span />
          <div className="dot" />
          <span />
          <div className="dot" />
          <span />
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Nuestra Carta</span>
        <div className="scroll-line" />
      </div>
    </header>
  );
}

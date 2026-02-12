import { useEffect, useRef, useState } from 'react';
import './DishCard.css';

export default function DishCard({ dish, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`dish-card ${visible ? 'dish-card--visible' : ''} ${dish.featured ? 'dish-card--featured' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="dish-number">{dish.id}</div>

      {dish.featured && <span className="dish-badge">&#9733; Plato Estrella</span>}

      <div className="dish-image-wrapper">
        <img
          className="dish-image"
          src={dish.image}
          alt={dish.name}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      </div>

      <div className="dish-body">
        <div className="dish-header">
          <h3 className="dish-name">{dish.name}</h3>
          <span className="dish-price">{dish.price}</span>
        </div>
        <div className="dish-divider" />
        <p className="dish-description">{dish.description}</p>
      </div>
    </article>
  );
}

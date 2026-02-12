import { useEffect, useRef, useState } from 'react';
import './DessertDivider.css';

export default function DessertDivider() {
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
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`dessert-divider ${visible ? 'dessert-divider--visible' : ''}`}
    >
      <div className="dessert-divider__line">
        <span />
        <div className="dessert-divider__label">Postre</div>
        <span />
      </div>
    </div>
  );
}

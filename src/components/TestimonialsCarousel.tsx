import React, { useState, useEffect } from "react";
import testimonials from "../data/testimonials";
import styles from "../styles/TestimonialsCarousel.module.css";

const TestimonialsCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  // Auto-scroll every 6s
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Handle swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;

    const delta = touchStartX - touchEndX;

    if (Math.abs(delta) > 50) {
      if (delta > 0) {
        nextSlide(); // Swipe left → next
      } else {
        prevSlide(); // Swipe right → prev
      }
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  return (
    <section className="section" style={{ background: "#fafafa" }}>
      <div className="container center">
        <h2>What Our Students Say</h2>
        <p className="small" style={{ marginBottom: "1.5rem" }}>
          Hear from some of the people we’ve trained and supported.
        </p>

        <div
          className={styles.carousel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`${styles.slide} ${i === index ? styles.active : ""}`}
            >
              {t.image && <img src={t.image} alt={t.name} className={styles.avatar} />}
              <p className={styles.message}>“{t.message}”</p>
              <div className={styles.meta}>
                <h4>{t.name}</h4>
                <span>{t.role}</span>
              </div>
            </div>
          ))}

          {/* Navigation */}
          <button className={styles.prev} onClick={prevSlide}>
            ‹
          </button>
          <button className={styles.next} onClick={nextSlide}>
            ›
          </button>

          {/* Dots */}
          <div className={styles.dots}>
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={`${styles.dot} ${i === index ? styles.activeDot : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;

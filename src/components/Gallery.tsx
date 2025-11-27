import React, { useState, useEffect } from "react";
import gallery from "../data/gallery";
import styles from "../styles/Gallery.module.css";
// import image1 from "../assets/ctbt 3.jpeg"

const Gallery: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // ESC key closes lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight" && selectedIndex !== null) {
        setSelectedIndex((prev) =>
          prev === gallery.length - 1 ? 0 : (prev ?? 0) + 1
        );
      }
      if (e.key === "ArrowLeft" && selectedIndex !== null) {
        setSelectedIndex((prev) =>
          prev === 0 ? gallery.length - 1 : (prev ?? 0) - 1
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const closeLightbox = () => setSelectedIndex(null);
  const nextImage = () =>
    setSelectedIndex((prev) =>
      prev === gallery.length - 1 ? 0 : (prev ?? 0) + 1
    );
  const prevImage = () =>
    setSelectedIndex((prev) =>
      prev === 0 ? gallery.length - 1 : (prev ?? 0) - 1
    );

  return (
    <section className="section" style={{ background: "#fafafa" }}>
      <div className="container center">
        <h2>Our Gallery</h2>
        <p className="small" style={{ marginBottom: "2rem" }}>
          A glimpse into our trainings, events, and student achievements.
        </p>

        <div className={styles.grid}>
          {gallery.map((item, idx) => (
            <div
              key={item.id}
              className={styles.card}
              onClick={() => setSelectedIndex(idx)}
            >
              <img src={item.image} alt={item.caption} />
              <div className={styles.overlay}>
                <span>{item.caption}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedIndex !== null && (
          <div className={styles.lightbox} onClick={closeLightbox}>
            <button className={styles.close} onClick={closeLightbox}>
              ✕
            </button>
            <button
              className={`${styles.arrow} ${styles.prev}`}
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
            >
              ‹
            </button>
            <div
              className={styles.lightboxContent}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={gallery[selectedIndex].image}
                alt={gallery[selectedIndex].caption}
              />
              <p className={styles.caption}>{gallery[selectedIndex].caption}</p>
            </div>
            <button
              className={`${styles.arrow} ${styles.next}`}
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
            >
              ›
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;

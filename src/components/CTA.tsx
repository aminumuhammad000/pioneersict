import React from "react";
import { Link } from "react-router-dom";
import styles from "../styles/CTA.module.css";

const CTA: React.FC = () => {
  return (
    <section className={styles.banner}>
      <div className="container center">
        <h2 className={styles.title}>Ready to Start Your ICT Journey?</h2>
        <p className={styles.subtitle}>
          Join <strong>thousands of learners</strong> who have already advanced
          their careers with <span style={{ fontWeight: 600 }}>PioneersICT</span>.
          Practical training, mentorship, and career growth await you.
        </p>

        <div className={styles.ctaWrap}>
          <Link to="/services" className={`${styles.btn} ${styles.btnPrimary}`}>
            🚀 Enroll Now
          </Link>
          <Link to="/contact" className={`${styles.btn} ${styles.btnSecondary}`}>
            Contact Us
          </Link>
        </div>

        <p style={{ opacity: 0.85, fontSize: "0.95rem" }}>
          ⭐ Trusted by <strong>10,000+ learners</strong> across Nigeria
        </p>
      </div>
    </section>
  );
};

export default CTA;

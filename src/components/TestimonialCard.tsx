import React from "react";
import styles from "../styles/TestimonialCard.module.css";
import { type Testimonial } from "../data/testimonials";

const TestimonialCard: React.FC<Testimonial> = ({ name, role, message, image }) => {
  return (
    <div className={styles.card}>
      {image && <img src={image} alt={name} className={styles.avatar} />}
      <p className={styles.message}>“{message}”</p>
      <div className={styles.meta}>
        <h4>{name}</h4>
        <span>{role}</span>
      </div>
    </div>
  );
};

export default TestimonialCard;

import React from "react";
import { Link } from "react-router-dom";
import styles from "../styles/ServiceCard.module.css";
import { type Service } from "../data/services";

const ServiceCard: React.FC<Service> = ({ id, title, desc, category }) => {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h3>{title}</h3>
        <span className={styles.badge}>{category}</span>
      </div>
      <p className={styles.desc}>{desc}</p>
      <div className={styles.footer}>
        <Link to={`/services/${id}`} className={styles.link}>Learn more →</Link>
      </div>
    </article>
  );
};

export default ServiceCard;

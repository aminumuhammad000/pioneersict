import React from "react";
import ServiceCard from "../components/ServiceCard";
import services from "../data/services";
import styles from "../styles/Services.module.css";

const Services: React.FC = () => {
  const training = services.filter((s) => s.category === "Training");
  const business = services.filter((s) => s.category === "Business Center");

  return (
    <div>
      {/* Intro */}
      <section className="section">
        <div className="container center">
          <h1>Our Services</h1>
          <p className={styles.lead}>
            At PioneersICT, we provide hands-on ICT training and reliable business center services designed 
            to meet the needs of students, entrepreneurs, and professionals.
          </p>
        </div>
      </section>

      {/* Training Services */}
      <section className="section" style={{ background: "#fafafa" }}>
        <div className="container">
          <h2>ICT Training Programs</h2>
          <p className={styles.lead}>
            Learn practical digital skills to boost your career, become a freelancer, or launch your business.
          </p>
          <div className={styles.grid}>
            {training.map((s) => (
              <ServiceCard key={s.id} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Business Center Services */}
      <section className="section">
        <div className="container">
          <h2>Business Center Services</h2>
          <p className={styles.lead}>
            Our business center offers fast, reliable, and affordable digital services to keep you productive.
          </p>
          <div className={styles.grid}>
            {business.map((s) => (
              <ServiceCard key={s.id} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: "#fafafa" }}>
        <div className="container center">
          <h2>Ready to Get Started?</h2>
          <p className={styles.lead}>
            Whether you want to upskill with our ICT training or make use of our business center, 
            we are here to serve you.
          </p>
          <a href="/contact" className="btn btn-primary">
            Contact Us Today
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;

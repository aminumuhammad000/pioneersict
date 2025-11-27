import React from "react";
import { Link } from "react-router-dom";
import styles from "../styles/Hero.module.css";

const Hero: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <h1>Empowering Youth Through Practical ICT Training</h1>
            <p className={styles.lead}>
              PioneersICT trains and equips individuals with digital skills to compete locally and globally. practical courses, hands-on projects and job-ready mentorship.
            </p>

            <div className={styles.ctas}>
              <Link to="/services" className="btn btn-primary">Explore Courses</Link>
              <Link to="/contact" className="btn btn-ghost">Contact Us</Link>
            </div>

            <div className={styles.statsWrap}>
              <div className={styles.stat}>
                <div className={styles.num} data-value="5000">5,000+</div>
                <div className={styles.label}>People Trained</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.num} data-value="50">50+</div>
                <div className={styles.label}>Partner Organizations</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.num} data-value="10">23+</div>
                <div className={styles.label}>Years of Impact</div>
              </div>
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.card}>
              <h3>Quick Enrollment</h3>
              <p className="small">Register interest and our team will contact you to guide the next steps.</p>
              <Link to="/contact" className="btn btn-primary" style={{width:'100%', marginTop: '12px'}}>Enroll Now</Link>
            </div>
          </div>
        </div>
      </div>

      {/* abstract accent */}
    </section>
  );
};

export default Hero;

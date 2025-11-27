import React from "react";
import Stats from "../components/Stats";
import styles from "../styles/About.module.css";

const About: React.FC = () => {
  return (
    <div>
      {/* Intro Section */}
      <section className="section">
        <div className="container">
          <h1>About PioneersICT</h1>
          <p className={styles.lead}>
            PioneersICT is a training and business center dedicated to equipping youth and professionals with 
            digital skills that create opportunities for career growth, entrepreneurship, and global competitiveness.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ background: "#fafafa" }}>
        <div className="container">
          <div className={styles.mvGrid}>
            <div className={styles.card}>
              <h2>Our Mission</h2>
              <p>
                To provide practical, high-quality ICT training that empowers individuals to succeed in today’s
                digital world, bridging the gap between education and employment.
              </p>
            </div>
            <div className={styles.card}>
              <h2>Our Vision</h2>
              <p>
                To be a leading ICT hub in Africa that transforms lives through innovation, digital skills, and
                opportunities for global impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section">
        <div className="container center">
          <h2>Our Achievements</h2>
          <p className={styles.lead}>
            Over the years, PioneersICT has impacted thousands of learners and contributed to the digital 
            transformation of Northern Nigeria.
          </p>
          <Stats />
        </div>
      </section>

      {/* Core Values */}
      <section className="section" style={{ background: "#fafafa" }}>
        <div className="container">
          <h2>Our Core Values</h2>
          <div className={styles.values}>
            <div className={styles.value}>
              <h3>Excellence</h3>
              <p>We deliver world-class training that meets industry standards and prepares learners for real opportunities.</p>
            </div>
            <div className={styles.value}>
              <h3>Innovation</h3>
              <p>We embrace creativity and new technologies to keep our training relevant and impactful.</p>
            </div>
            <div className={styles.value}>
              <h3>Integrity</h3>
              <p>We build trust by being honest, transparent, and committed to our learners’ success.</p>
            </div>
            <div className={styles.value}>
              <h3>Community</h3>
              <p>We believe in giving back and empowering local communities through digital skills development.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

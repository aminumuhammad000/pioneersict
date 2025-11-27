import React from "react";
import Hero from "../components/Hero";
// import Stats from "../components/Stats";
import ServiceCard from "../components/ServiceCard";
import services from "../data/services";
import styles from "../styles/Home.module.css";
import TestimonialsCarousel from "../components/TestimonialsCarousel";
import Partners from "../components/Partners";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Team from "../components/Team";
import Gallery from "../components/Gallery";
import About from "./About";

const Home: React.FC = () => {
  return (
    <div>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Impact / Stats Section */}
      {/* <section className="section" style={{ background: "#fafafa" }}>
        <div className="container center">
          <h2>Our Impact</h2>
          <p className={styles.lead}>
            For over a decade, PioneersICT has trained thousands and partnered
            with organizations to drive digital skills in Northern Nigeria.
          </p>
          <Stats />
        </div>
      </section> */}

      <section>
        <About />
      </section>

      {/* 3. Services Preview */}
      <section className="section">
        <div className="container">
          <h2>Popular Programs</h2>
          <p className={styles.lead}>
            Our top programs designed to give you practical, job-ready ICT
            skills.
          </p>
          <div className={styles.grid}>
            {services.slice(0, 4).map((s) => (
              <ServiceCard key={s.id} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="section" style={{ background: "#fafafa" }}>
        <div className="container">
          <h2>Why Choose PioneersICT?</h2>
          <div className={styles.features}>
            <div className={styles.feature}>
              <h3>Practical Training</h3>
              <p>
                Hands-on projects and exercises that prepare you for real-world
                challenges.
              </p>
            </div>
            <div className={styles.feature}>
              <h3>Mentorship</h3>
              <p>
                Our instructors guide you through each step with personalized
                support.
              </p>
            </div>
            <div className={styles.feature}>
              <h3>Career Growth</h3>
              <p>
                Learn freelancing, entrepreneurship, and job-readiness skills to
                kickstart your career.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="section" style={{ background: "#fafafa" }}>
        <div className="container center">
          <TestimonialsCarousel />
        </div>
      </section>

      {/* 6. Team */}
      <Team />

      {/* 7. Gallery */}
      <Gallery />

      {/* 8. Partners */}
      <Partners />

      {/* 9. FAQ */}
      <FAQ />

      {/* 10. CTA */}
      <CTA />
    </div>
  );
};

export default Home;

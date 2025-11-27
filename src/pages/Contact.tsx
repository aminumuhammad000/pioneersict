import React from "react";
import styles from "../styles/Contact.module.css";

const Contact: React.FC = () => {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.infoCard}>
            <h2>Contact Us</h2>
            <p className="small">We’d love to hear from you about training, partnerships or business center services.</p>
            <ul className={styles.list}>
              <li><strong>Address:</strong> Kano, Nigeria</li>
              <li><strong>Email:</strong> info@pioneersict.com</li>
              <li><strong>Phone:</strong> +234 801 234 5678</li>
            </ul>
            <div style={{marginTop: '12px'}}>
              <a href="/contact" className="btn btn-ghost">View Location</a>
            </div>
          </div>

          <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className={styles.formCard}>
            <h3>Send us a message</h3>
            <div className={styles.row}>
              <input name="name" className={styles.input} placeholder="Your name" required />
              <input name="email" className={styles.input} placeholder="Your email" type="email" required />
            </div>
            <input name="phone" className={styles.input} placeholder="Phone (optional)" />
            <textarea name="message" className={styles.textarea} rows={6} placeholder="How can we help?" required />
            <button type="submit" className="btn btn-primary" style={{width:'100%'}}>Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

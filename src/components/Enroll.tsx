// components/Enroll.tsx
import React from "react";
import styles from "../styles/Enroll.module.css";
import { FaWhatsapp, FaPhone } from "react-icons/fa";

const Enroll: React.FC = () => {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.grid}>
          {/* Info Section */}
          <div className={styles.infoCard}>
            <h2>Enroll Now</h2>
            <p className="small">
              Register for any of our ICT courses or contact us directly via WhatsApp or phone.
            </p>
            <ul className={styles.list}>
              <li>
                <strong>Address:</strong> Suite 3-4, Gidan Saude, Beside First Bank, Zoo Road, Kano
              </li>
              <li>
                <strong>Email:</strong> pioneerscbt@gmail.com
              </li>
              <li>
                <strong>Phone:</strong> +234 701 053 3335
              </li>
            </ul>
            <div className={styles.contactBtns}>
              <a href="https://wa.me/2347010533335" target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
                <FaWhatsapp /> Chat on WhatsApp
              </a>
              <a href="tel:+2347010533335" className={styles.call}>
                <FaPhone /> Call Now
              </a>
            </div>
          </div>

          {/* Enroll Form */}
          <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className={styles.formCard}>
            <h3>Course Registration</h3>
            <div className={styles.row}>
              <input name="name" className={styles.input} placeholder="Full Name" required />
              <input name="email" className={styles.input} placeholder="Email" type="email" required />
            </div>
            <div className={styles.row}>
              <input name="phone" className={styles.input} placeholder="Phone Number" required />
              <input name="age" className={styles.input} placeholder="Age" type="number" required />
            </div>
            <select name="course" className={styles.input} required>
              <option value="">Select Course</option>
              <option value="computer-literacy">Computer Literacy & Digital Skills</option>
              <option value="web-dev">Web & Mobile App Development</option>
              <option value="data-ai">Data Science & AI</option>
              <option value="graphic-design">Graphic & UI/UX Design</option>
              <option value="cybersecurity">Cybersecurity & Ethical Hacking</option>
              <option value="blockchain">Blockchain & Web3 Technologies</option>
            </select>
            <textarea
              name="message"
              className={styles.textarea}
              rows={5}
              placeholder="Any special requests or questions?"
            />
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
              Enroll Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Enroll;

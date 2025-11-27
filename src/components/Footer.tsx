import React from "react";
import styles from "../styles/Footer.module.css";

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <h4>PioneersICT</h4>
            <p className="small">Empowering youth with practical ICT skills in Kano, Nigeria.</p>
          </div>
          <div>
            <h5>Contact</h5>
            <p className="small">info@pioneersict.com</p>
            <p className="small">+234 801 234 5678</p>
          </div>
          <div>
            <h5>Quick Links</h5>
            <ul className={styles.links}>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} PioneersICT</span>
          <span className={styles.muted}>All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

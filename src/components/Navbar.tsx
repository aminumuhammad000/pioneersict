import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "../styles/Navbar.module.css";
import logo from "../assets/logo.png";

const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  const loc = useLocation();
  const active = loc.pathname === to;
  return (
    <Link to={to} className={`${styles.link} ${active ? styles.active : ""}`}>
      {children}
    </Link>
  );
};

const Navbar: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.brand}>
          <div className={styles.logoText}>
            <img src={logo} alt="pioneersict" width="150"/>
          </div>
          {/* <div className={styles.tag}>ICT Training & Business Center</div> */}
        </Link>

        <nav className={styles.nav}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link to="/contact" className={styles.cta}>Enroll</Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

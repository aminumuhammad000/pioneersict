import React from "react";
import partners from "../data/partners";
import styles from "../styles/Partners.module.css";

const Partners: React.FC = () => {
  return (
    <section className="section" style={{ background: "#fafafa" }}>
      <div className="container center">
        <h2>Trusted by Our Partners</h2>
        <p className="small" style={{ marginBottom: "1.5rem" }}>
          We collaborate with organizations, institutions, and businesses to empower communities.
        </p>

        <div className={styles.grid}>
          {partners.map((p) => (
            <div key={p.id} className={styles.card}>
              <img src={p.logo} alt={p.name} title={p.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;

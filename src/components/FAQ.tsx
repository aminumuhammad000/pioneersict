import React, { useState } from "react";
import faqs from "../data/faqs";
import styles from "../styles/FAQ.module.css";

const FAQ: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section">
      <div className="container center">
        <h2>Frequently Asked Questions</h2>
        <p className="small" style={{ marginBottom: "1.5rem" }}>
          Everything you need to know about our training and services.
        </p>

        <div className={styles.list}>
          {faqs.map((faq) => (
            <div key={faq.id} className={styles.item}>
              <button
                className={styles.question}
                onClick={() => toggle(faq.id)}
              >
                {faq.question}
                <span
                  className={`${styles.icon} ${
                    activeId === faq.id ? styles.rotate : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {activeId === faq.id && (
                <div className={styles.answer}>{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

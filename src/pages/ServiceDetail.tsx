import React, { useState } from "react";
import ServiceCard from "../components/ServiceCard";
import services from "../data/services";
import styles from "../styles/Services.module.css";

const Services: React.FC = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | "Training" | "Business Center">("All");

  // Filter logic
  const filteredServices = services.filter((s) => {
    const matchesCategory = category === "All" || s.category === category;
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.desc.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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

      {/* Filter Bar */}
      <div className={styles.filterBar}>
        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.search}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as any)}
          className={styles.select}
        >
          <option value="All">All</option>
          <option value="Training">Training</option>
          <option value="Business Center">Business Center</option>
        </select>
      </div>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          {filteredServices.length > 0 ? (
            <div className={styles.grid}>
              {filteredServices.map((s) => (
                <ServiceCard key={s.id} {...s} />
              ))}
            </div>
          ) : (
            <p className="center small">No services match your search.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Services;

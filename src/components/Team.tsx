import React from "react";
import team from "../data/team";
import styles from "../styles/Team.module.css";

const Team: React.FC = () => {
  return (
    <section className="section">
      <div className="container center">
        <h2>Meet Our Team</h2>
        <p className="small" style={{ marginBottom: "2rem" }}>
          Passionate professionals dedicated to empowering our community through ICT.
        </p>

        <div className={styles.carousel}>
          <div className={styles.track}>
            {team.map((member) => (
              <div key={member.id} className={styles.card}>
                <img
                  src={member.image}
                  alt={member.name}
                  className={styles.photo}
                />
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;

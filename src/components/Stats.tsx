import React, { useEffect, useRef } from "react";
import styles from "../styles/Stats.module.css";

type Stat = { id:string; label:string; value:number; suffix?:string };

const stats: Stat[] = [
  { id: "t1", label: "People Trained", value: 5000, suffix: "+" },
  { id: "t2", label: "Partner Organizations", value: 50, suffix: "+" },
  { id: "t3", label: "Years of Impact", value: 23, suffix: "+" },
];

const animate = (el: HTMLElement, to: number, duration = 1400) => {
  const start = 0;
  const startTime = performance.now();
  const step = (ts: number) => {
    const progress = Math.min((ts - startTime) / duration, 1);
    const current = Math.floor(progress * (to - start) + start);
    el.textContent = String(current);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const Stats: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const nums = el.querySelectorAll<HTMLElement>("[data-value]");
            nums.forEach((n) => {
              const to = Number(n.dataset.value || "0");
              animate(n, to);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.wrap} ref={containerRef}>
      {stats.map((s) => (
        <div key={s.id} className={styles.item}>
          <div className={styles.num} data-value={s.value}>{s.value}</div>
          <div className={styles.label}>{s.label}</div>
        </div>
      ))}
    </div>
  );
};

export default Stats;

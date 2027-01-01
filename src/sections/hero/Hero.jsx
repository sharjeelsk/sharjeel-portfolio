import React from 'react';
import styles from './Hero.module.scss';

const stats = [
  { value: '6+', label: 'years full stack' },
  { value: '20', label: 'engineers led' },
  { value: '130K+', label: 'users served' },
  { value: '95%', label: 'RAG accuracy' },
];

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.info}>
        <h1 className={styles.gradientText}>Sharjeel Shaikh</h1>
        <p className={styles.role}>Senior Full Stack AI Engineer</p>
        <p className={styles.summary}>
          I build production platforms end to end: React and TypeScript front ends, FastAPI and
          Node.js services, and <span>LLM and multi-agent systems</span> on top.
        </p>

        <dl className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.actions}>
          <a className={styles.primary} href="#projects">See my work</a>
          <a className={styles.secondary} href="/Sharjeel_Shaikh_Resume.pdf" download>
            Download resume
          </a>
        </div>
      </div>

      <div className={styles.profileSection}>
        <img src="/profile.webp" alt="Sharjeel Shaikh" />
      </div>
    </section>
  );
}

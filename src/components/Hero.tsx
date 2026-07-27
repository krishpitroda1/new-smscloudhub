import React from 'react';
import styles from './Hero.module.css';

const stats = [
  { value: '185+', label: 'Countries' },
  { value: '500+', label: 'Operator Partners' },
  { value: '1000', label: 'TPS Capacity' },
  { value: '24x7', label: 'Expert Support' },
];

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      
      <div className={`${styles.heroContent} animate-fade-in`}>
        <h1 className={styles.title}>
          <span className="text-gradient">SMSCloud Hub</span>
        </h1>
        <p className={styles.subtitle}>
          Smart, Simple & Effective <br/> Communication On The Go
        </p>
        
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={`${styles.statCard} glass-panel`} style={{ animationDelay: `${index * 0.1}s` }}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;

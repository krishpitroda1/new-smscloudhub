import React from 'react';
import styles from './WhyChooseUs.module.css';

const reasons = [
  {
    title: 'Ethical Practices & Social Responsibility',
    desc: 'Built on trust, transparency and corporate accountability with active CSR programs across telecom communities.',
    numClass: styles.num1
  },
  {
    title: 'Award-Winning Trustworthiness',
    desc: 'Multiple international industry awards recognising service excellence, innovation and CSR commitment.',
    numClass: styles.num2
  },
  {
    title: 'Futuristic Solutions & Innovation',
    desc: 'AI-integrated CPaaS, RCS, WhatsApp Business and next-gen communication tools for modern enterprises.',
    numClass: styles.num3
  },
  {
    title: 'Carrier Grade Technology',
    desc: 'Enterprise-grade SMSC infrastructure - 700-1000 TPS with built-in redundancy and 24x7 NOC monitoring.',
    numClass: styles.num4
  },
  {
    title: '24x7 Accessible Expert Team',
    desc: 'Round-the-clock L1/L2/L3 support with dedicated account management and SLA-backed guarantees.',
    numClass: styles.num5
  },
  {
    title: 'Delivering Value Without Hassle',
    desc: 'Transparent pricing, rapid onboarding and end-to-end managed services from day one.',
    numClass: styles.num6
  }
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            WHY CLIENTS <span className="text-gradient">CHOOSE US</span>
          </h2>
          <p className={styles.subtitle}>
            Trusted by enterprises, operators and carriers across 185+ countries
          </p>
        </div>

        <div className={styles.grid}>
          {reasons.map((reason, idx) => (
            <div key={idx} className={`${styles.card} glass-panel`}>
              <div className={`${styles.number} ${reason.numClass}`}>
                {idx + 1}
              </div>
              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{reason.title}</h3>
                <p className={styles.cardText}>{reason.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

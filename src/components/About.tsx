import React from 'react';
import styles from './About.module.css';

const aboutFeatures = [
  {
    title: 'Global Connectivity',
    description: 'Seamless A2P SMS and multi-channel messaging across 185+ countries with 500+ carrier partnerships.',
    icon: '🌍',
    color: '#00d2ff'
  },
  {
    title: 'Carrier-Grade Technology',
    description: 'Robust SMSC infrastructure - 700 TPS standard, burstable to 1000 TPS - with full cloud redundancy.',
    icon: '⚙️',
    color: '#3a7bd5'
  },
  {
    title: 'Expert-Led Services',
    description: 'A2P SMS specialists providing 24x7 L1/L2/L3 managed support with SLA-backed commitments.',
    icon: '👨‍💻',
    color: '#f09819'
  },
  {
    title: 'Innovation Focus',
    description: 'AI-integrated CPaaS, WhatsApp Business, RCS and next-gen tools for modern enterprises.',
    icon: '🚀',
    color: '#00f260'
  }
];

const About = () => {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            ABOUT <span className="text-gradient">US</span>
          </h2>
          <p className={styles.description}>
            SMSCloud Hub is a cloud-based communications platform empowering Carriers, 
            Hubs, Telcos & Enterprise businesses through multi-channel messaging globally.
          </p>
        </div>

        <div className={styles.grid}>
          {aboutFeatures.map((feature, index) => (
            <div key={index} className={`${styles.card} glass-panel`}>
              <div 
                className={styles.iconWrapper} 
                style={{ background: `linear-gradient(135deg, ${feature.color}33, ${feature.color}11)`, color: feature.color, border: `1px solid ${feature.color}66` }}
              >
                {feature.icon}
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardText}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

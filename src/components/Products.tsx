import React from 'react';
import styles from './Products.module.css';

const products = [
  {
    title: 'WhatsApp for Business',
    badge: 'Meta ISV Partner',
    desc: 'ISV Meta Partner. Full onboarding, chatbot deployment & WhatsApp Message API for rich, conversational business messaging.',
    cardClass: styles.card1
  },
  {
    title: 'RCS Messaging',
    badge: 'GSMA Supported',
    desc: 'Next-gen SMS with images, video, typing indicators, group chats & read receipts. Available on Android & iOS.',
    cardClass: styles.card2
  },
  {
    title: 'Voice Services',
    badge: '24x7 Uptime',
    desc: 'Domestic IVR, International VoIP, Outbound & Bulk Calls with full dashboard integration and cloud-based delivery.',
    cardClass: styles.card3
  },
  {
    title: '2-Way SMS',
    badge: 'Real-Time',
    desc: 'Personalised bidirectional messaging enabling instant, real-time customer engagement and stronger relationships.',
    cardClass: styles.card4
  },
  {
    title: 'CPaaS Platform',
    badge: 'All-in-One',
    desc: 'Email, SMS, Voice, Video, Chatbot & Analytics from a single vendor. CRM-ready with expert consulting support.',
    cardClass: styles.card5
  },
  {
    title: 'Number Services',
    badge: 'Global Reach',
    desc: 'Virtual Numbers (VN), Toll-Free (TFN), Direct Inward Dialing (DID) and Missed Call services available globally.',
    cardClass: styles.card6
  }
];

const Products = () => {
  return (
    <section id="products" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            MULTI-CHANNEL <span className="text-gradient">COMMUNICATIONS</span>
          </h2>
          <p className={styles.subtitle}>
            One platform. Every channel. Seamless customer engagement.
          </p>
        </div>

        <div className={styles.grid}>
          {products.map((product, idx) => (
            <div key={idx} className={`${styles.card} ${product.cardClass} glass-panel`}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>{product.title}</h3>
                <span className={styles.badge}>{product.badge}</span>
              </div>
              <p className={styles.cardText}>{product.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;

import React from 'react';
import styles from './Services.module.css';

const verticals = [
  {
    title: 'ENTERPRISE',
    className: styles.enterprise,
    dotColor: '#00d2ff',
    items: ['WhatsApp for Business', 'A2P SMS', 'Voice (IVR / VoIP)', 'CPaaS Platform', 'Virtual / Toll-Free Numbers']
  },
  {
    title: 'OPERATOR',
    className: styles.operator,
    dotColor: '#f09819',
    items: ['A2P SMS Interconnect', 'Managed Services', 'SMSC Firewall', 'Carrier Grade Platform', 'VAS']
  },
  {
    title: 'CARRIER',
    className: styles.carrier,
    dotColor: '#00f260',
    items: ['A2P SMS (Global)', 'Virtual Numbers (VN)', 'Direct Inward Dialing', '0-Hop / 1-Hop Routes', '185+ Country Reach']
  },
  {
    title: 'TECHNOLOGY',
    className: styles.technology,
    dotColor: '#b224ef',
    items: ['Messaging Platform', 'CloudSkool++', 'CPaaS Platform', 'Cloud Contact Center', 'Hotel & Taxi Apps']
  }
];

const Services = () => {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            PRODUCTS, SERVICES & <span className="text-gradient">SOLUTIONS</span>
          </h2>
          <p className={styles.subtitle}>
            Four strategic verticals serving the complete telecom ecosystem
          </p>
        </div>

        <div className={styles.grid}>
          {verticals.map((vertical, idx) => (
            <div key={idx} className={styles.verticalCard}>
              <div className={`${styles.cardHeader} ${vertical.className}`}>
                {vertical.title}
              </div>
              <ul className={styles.itemList}>
                {vertical.items.map((item, i) => (
                  <li key={i} className={styles.item}>
                    <span className={styles.dot} style={{ backgroundColor: vertical.dotColor }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

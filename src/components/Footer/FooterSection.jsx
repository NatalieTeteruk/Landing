import React from 'react';
import styles from '../Footer/Footer.module.css';

const FooterSection = ({ title, links, children }) => {
  return (
    <div className={styles.section}>
      {title && <h2 className={styles.title2}>{title}</h2>}
      {links && links.map((link, index) => (
        <a key={index} href={link.url || "#"}>{link.text}</a>
      ))}
      {children}
    </div>
  );
};

export default FooterSection;
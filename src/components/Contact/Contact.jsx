import React from "react";
import styles from "../Contact/Contact.module.css";
import contact from "../../assets/images/project.png";

const Contact = () => {
  return (
    <section className={styles.contactWrap}>
      <div className={styles.wrap}>
        <div className={styles.contactInfo}>
          <h2 className={styles.contactTitle}>
            Estamos listos para conversar contigo
          </h2>
          <p>
            Nuestros consultores te ayudarán a llevar tu organización al
            siguiente nivel.
          </p>
          <button>Contáctanos</button>
        </div>
        <div className={styles.contactImage}>
          <img src={contact} alt="" />
        </div>
      </div>
    </section>
  );
};

export default Contact;

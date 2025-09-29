import React, { useState } from "react";
import styles from "../Section7/Section7.module.css";
import man from "../../assets/images/man1.jpg";

const Section7 = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const items = [
    {
      title: "¿Por qué elegir un servicio de consultoría en Comercio Electrónico?",
      content:
        "Para poder lograr nuestros objetivos de negocio, es importante tener un aliado que pueda dar acompañamiento y soporte en la estrategia de la tienda virtual. Ahí cobra relevancia el rol de una consultoría en comercio electrónico, ya que identifica los puntos de mejora durante toda la interación del potencial cliente con la tienda virtual. Desde el primer contacto que tiene a través de los diferentes canales digitales hasta la atención post venta y fidelización. Todo esto soportado a través de un equipo interdisciplinario y experto.",
    },
    {
      title: "¿Cómo puedo elegir el CRM más adecuado para mi empresa?",
      content:
        "Para poder lograr nuestros objetivos de negocio, es importante tener un aliado que pueda dar acompañamiento y soporte en la estrategia de la tienda virtual. Ahí cobra relevancia el rol de una consultoría en comercio electrónico, ya que identifica los puntos de mejora durante toda la interación del potencial cliente con la tienda virtual. Desde el primer contacto que tiene a través de los diferentes canales digitales hasta la atención post venta y fidelización. Todo esto soportado a través de un equipo interdisciplinario y experto.",
    },
    {
      title: "¿Por qué debo migrar a Google Analytics 4?",
      content:
        "Para poder lograr nuestros objetivos de negocio, es importante tener un aliado que pueda dar acompañamiento y soporte en la estrategia de la tienda virtual. Ahí cobra relevancia el rol de una consultoría en comercio electrónico, ya que identifica los puntos de mejora durante toda la interación del potencial cliente con la tienda virtual. Desde el primer contacto que tiene a través de los diferentes canales digitales hasta la atención post venta y fidelización. Todo esto soportado a través de un equipo interdisciplinario y experto.",
    },
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  
  return (
    <section className={styles.wrapSection}>
      <div className={styles.wrap}>
        <div className={styles.imageWrap}>
          <img src={man} alt="Man" />
        </div>
        
        <div className={styles.contentWrap}>
          <div className={styles.titleMain}>
            <h2>Preguntas frecuentes</h2>
            <p className={styles.subtitle}>Aclara todas tus dudas acerca de nuestras soluciones y cartera de servicios.</p>
          </div>
          
          <div className={styles.accordion}>
            {items.map((item, index) => (
              <div key={index} className={styles.accordionItem}>
                <button
                  className={`${styles.accordionHeader} ${
                    activeIndex === index ? styles.active : ""
                  }`}
                  onClick={() => toggleAccordion(index)}
                >
                  {item.title}
                  <span className={styles.accordionIcon}>
                    {activeIndex === index ? "▲" : "▼"}
                  </span>
                </button>
                <div
                  className={`${styles.accordionContent} ${
                    activeIndex === index ? styles.show : ""
                  }`}
                >
                  <p>{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section7;
import React from "react";
import styles from "../InfoLinks/Info.module.css";

import basket from "../../assets/images/Basket.png";
import consultation from "../../assets/images/Consultation.png";
import statistic from "../../assets/images/Statistic.png";
import sync from "../../assets/images/Sync.png";
import laptop from "../../assets/images/Laptop Analysis.png";
import technicalInformation from "../../assets/images/Technical Information.png";
import rise from "../../assets/images/Rise.png";
import user from "../../assets/images/Node_user.png";
import rectangle from "../../assets/images/Rectangle 423.png";


const CardIcon = ({ iconSrc, alt }) => (
  <div className="cardIcon">
    <img src={iconSrc} alt={alt} className="cardIconImage" />
  </div>
);

const Info = () => {
  const cardsData = [
    {
      id: 1,
      icon: laptop,
      title: "Canales digitales y Growth Haking",
      description:
        "Atrae más clientes a través de Canales digitales y potencia tus resultados con Growth Hacking.",
    },
    {
      id: 2,
      icon: basket,
      title: "E-commerce",
      description: "Desarrolla estrategias que impulsen tu e-commerce.",
    },
    {
      id: 3,
      icon: user,
      title: "Headhunting y Mentoring",
      description: "Recluta, selecciona personal y forma talento digital de alto performance.",
    },
    {
      id: 4,
      icon: consultation,
      title: "Consultoría CRM",
      description: "Crea, desarrolla y mejora la relación con tus clientes.",
    },
    {
      id: 5,
      icon: rise,
      title: "Analítica Digital e Inteligencia Artificial",
      description: "Mide, visualiza y capitaliza la data de tu empresa.",
    },
    {
      id: 6,
      icon: sync,
      title: "Diseño de experiencia y Transformación Digital",
      description: "Conoce y mejora la experiencia UX/UI de los usuarios en mis activos digitales.",
    },
    {
      id: 7,
      icon: statistic,
      title: "Publicidad digital",
      description: "Logra tus objetivos de negocio usando medios digitales pagados y SEM.",
    },
    {
      id: 8,
      icon: technicalInformation,
      title: "Marketing Automation",
      description: "Automatiza acciones,entrega contenido personalizado y fideliza a los clientes con nuestras soluciones",
    },
  ];
  return (
    <div className={styles.info}>
      <h1 className={styles.infoTitle}>Contamos con soluciones en</h1>
      <div className={styles.cardsRow}>
        {cardsData.map((card) => (
          <div key={card.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <CardIcon iconSrc={card.icon} alt={card.alt || card.title} />
              <h3 className={styles.cardTitle}>{card.title}</h3>
            </div>
            <div className={styles.cardMainWrap}>
              <div className={styles.descriptionWrap}>
                <p className={styles.cardDescription}>{card.description}</p>
              </div>
              <a href="#">Ver servicios</a>
            </div>
            <div className={styles.rectangleDown}>
              <img src={rectangle} alt="" />
            </div>
            
          </div>
          
        ))}
      </div>
    </div>
  );
};

export default Info;

import React from "react";
import styles from "../Content/Content.module.css";
import image1 from "../../assets/images/Imagen1.png";
import image2 from "../../assets/images/Imagen.png";
import image3 from "../../assets/images/Imagen2.png";

const Content = () => {
  const cardsContent = [
    {
      id: 1,
      icon: image3,
      subtitle: "Experience Design",
      title: "Título del contenido",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elit elementum nisl sed donec. Egestas ullamcorper elit laoreet nibh tristique bibendum commodo velit. ",
    },
    {
      id: 2,
      icon: image2,
      subtitle: "Experience Design",
      title: "Título del contenido",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elit elementum nisl sed donec. Egestas ullamcorper elit laoreet nibh tristique bibendum commodo velit. ",
    },
    {
      id: 3,
      icon: image1,
      subtitle: "Experience Design",
      title: "Título del contenido",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elit elementum nisl sed donec. Egestas ullamcorper elit laoreet nibh tristique bibendum commodo velit.",
    },
  ];
  return (
    <div className={styles.content}>
      <h1 className={styles.contentTitle}>Contenido para ti</h1>
      <div className={styles.cardsRow}>
        {cardsContent.map((card) => (
          <div key={card.id} className={styles.card}>
            <div className={styles.imgCard}>
              <img
                src={card.icon}
                alt={card.title}
                className={styles.cardIcon}
              />
            </div>
            <div className={styles.wrapBox}>
              <div className={styles.cardHeader}>
                <h4 className={styles.cardSubtitle}>{card.subtitle}</h4>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDescription}>{card.description}</p>
                <p className={styles.tag}>Tag</p>
              </div>
              <div className={styles.linkWrap}>
                <a href="#" className={styles.link}>Me interesa →</a>
              </div>
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Content;

import React, { useState, useEffect } from 'react';
import styles from '../Recommendation/Recommendation.module.css'
import cineplanet from '../../assets/images/image 260.png'
import bcp from '../../assets/images/image 260 (1).png'
import protecta from '../../assets/images/image 261.png'
import narsa from '../../assets/images/image2.png'
import narsa2 from '../../assets/images/image2.png'
import womenImg from '../../assets/images/image 259.png'

const Recommendation = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  
  const cardsData = [
    {
      id: 1,
      image: cineplanet,
      title: "Logramos reducir la información que debe ingresar el usuario a un solo campo, y realizar esto desde un modal sin alterar su navegación. Menos pasos en el proceso de compra incrementan el ratio de conversión significativamente.",
      photo: narsa,
      name: "Diego Nasra",
      description: "Product Owner en BCP"
    },
    {
      id: 2,
      image: bcp,
      title: "“Logramos reducir la información que debe ingresar el usuario a un solo campo, sin alterar su navegación. Menos pasos en el proceso de compra incrementan el ratio de conversión significativamente.”",
      photo: narsa2,
      name: "Diego Nasra",
      description: "Product Owner en BCP"
    },
    {
      id: 3,
      image: protecta,
      title: "“Trabajar de la mano con Neo, nos permite alinear la estrategia digital de la marca con los objetivos de negocio, planteándonos metas cada vez más retadoras”",
      photo: womenImg,
      name: "Rocío Merino Loredo",
      description: "Subgerente de Marketing y CX, Protecta"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % cardsData.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [cardsData.length]);

  // const handlePrev = () => {
  //   setCurrentIndex(prevIndex => (prevIndex - 1 + cardsData.length) % cardsData.length);
  // };

  // const handleNext = () => {
  //   setCurrentIndex(prevIndex => (prevIndex + 1) % cardsData.length);
  // };

  // const goToSlide = (index) => {
  //   setCurrentIndex(index);
  // };

  const getCardClass = (index) => {
    if (index === currentIndex) return `${styles.card} ${styles.cardCenter}`;
    if (index === (currentIndex - 1 + cardsData.length) % cardsData.length) return `${styles.card} ${styles.cardLeft}`;
    if (index === (currentIndex + 1) % cardsData.length) return `${styles.card} ${styles.cardRight}`;
    return `${styles.card} ${styles.cardHidden}`;
  };

  return (
    <div className={styles.carouselContainer}>
      <h1>Nuestros clientes nos recomiendan</h1>      
      <div className={styles.carouselWrapper}>
        <div className={styles.carousel}>
          {cardsData.map((card, index) => (
            <div key={card.id} className={getCardClass(index)}>
              <div className={styles.cardImage}>
                <img src={card.image} alt={card.title} className={styles.carouselImg} />
              </div>
              <div className={styles.cardContent}>
                <h3>{card.title}</h3>
                <div className={styles.person}>
                  <img src={card.photo} alt="" className={styles.photo}/>
                  <div className={styles.name}>
                    <p>{card.name}</p>
                    <p>{card.description}</p>
                  </div>
                  </div>
                <button className={styles.cardButton}>Ver caso de éxito</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recommendation;
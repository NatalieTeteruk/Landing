import React, { useState, useEffect } from "react";
import styles from "../Section5/Section5.module.css";
import build from "../../assets/images/image 237.png";

const Section5 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: build,
      title: "Caso de éxito",
      title2: "Bellcorp hace uso de datos para el Customer Journey",
      description:
        "Abbott nos buscó para realizar un diagnóstico estratégico de los principales indicadores digitales de las brand pages y programas de lealtad de Abbott Perú para obtener claridad en el viaje del usuario.",
    },
    {
      image: build,
      title: "Caso de éxito",
      title2: "Bellcorp hace uso de datos para el Customer Journey",
      description:
        "Abbott nos buscó para realizar un diagnóstico estratégico de los principales indicadores digitales de las brand pages y programas de lealtad de Abbott Perú para obtener claridad en el viaje del usuario.",
    },
    {
      image: build,
      title: "Caso de éxito",
      title2: "Bellcorp hace uso de datos para el Customer Journey",
      description:
        "Abbott nos buscó para realizar un diagnóstico estratégico de los principales indicadores digitales de las brand pages y programas de lealtad de Abbott Perú para obtener claridad en el viaje del usuario.",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Переход к предыдущему слайду
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Автопрокрутка слайдов
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.aboutWrap}>
      <div className={styles.sliderContainer}>
        <div className={styles.slider}>
          <div
            className={styles.slidesContainer}
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div key={index} className={styles.slide}>
                <div className={styles.imageContainer}>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className={styles.sliderImg}
                  />
                </div>
                <div className={styles.textContainer}>
                  <div className={styles.mainSliderTitle}>
                    <h3 className={styles.slideTitle}>{slide.title}</h3>
                    <h4 className={styles.slideSubtitle}>{slide.title2}</h4>
                  </div>
                  <p className={styles.slideDescription}>{slide.description}</p>
                  <button className={styles.slideBtn}>Ver el caso</button>
                </div>
              </div>
            ))}
          </div>
          {/* <button
            className={`${styles.sliderBtn} ${styles.prev}`}
            onClick={prevSlide}
          >
            &#10094;
          </button>
          <button
            className={`${styles.sliderBtn} ${styles.next}`}
            onClick={nextSlide}
          >
            &#10095;
          </button> */}
        </div>
      </div>
    </section>
  );
};

export default Section5;

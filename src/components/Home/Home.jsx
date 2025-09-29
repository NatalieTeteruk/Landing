import React from "react";
import styles from "./Home.module.css";
import businessImage from "../../assets/images/business.png";
import arrowLine from "../../assets/images/arrow-right-line.png";
import rectangleImg from "../../assets/images/Subtract.png";

const Home = () => {
  return (
    <section className={styles.home}>
      <div className={styles.wrap}>
        <div className={styles.homeContent}>
          <h1 className={styles.pageInfo}>
            Unimos la data y el diseño centrado en el usuario para obtener
            resultados de negocio
          </h1>
          <div className={styles.btn}>
            <button className={styles.whiteBtn}>Contáctanos</button>
            <button className={styles.btnFrame}>
              Ver soluciones{" "}
              <img src={arrowLine} alt="" className={styles.lineBtnRight} />
            </button>
          </div>
          <div className={styles.infoFrame}>
            <div>
              <div className={styles.txtStyle}>21</div>
              <p className={styles.txtStyles}>años de experiencia</p>
            </div>
            <div>
              <div className={styles.txtStyle}>+100</div>
              <p className={styles.txtStyles}>
                empresas en más de 15 sectores distintos
              </p>
            </div>
            <div>
              <div className={styles.txtStyle}>+800 </div>
              <p className={styles.txtStyles}>
                proyectos ejecutados en los últimos 5 años
              </p>
            </div>
          </div>
        </div>
        <div className={styles.imgHome}>
         
          <img src={businessImage} alt="" className={styles.businessImg} />
        </div>
         <img src={rectangleImg} alt="" className={styles.rectangleImage} />
      </div>
    </section>
  );
};

export default Home;

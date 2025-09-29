import React from "react";
import styles from "../Footer/Footer.module.css";
import vector from "../../assets/images/Vector 94.png";
import logo from "../../assets/images/Logo NEON.png";
import book from "../../assets/images/image 290.png";

const FooterLast = () => {
  return (
    <div className={styles.footerSection}>
      <img src={vector} alt="" className={styles.imgStyle} />
      <div className={styles.info}>
        <div className={styles.logoFooter}>
          <img src={logo} alt="" />
        </div>
        <div className={styles.footerInfo}>
          <p>
            © 2022 NEO Consulting - Todos los derechos reservados | Política de
            privacidad | Terminos de uso | Politica de Cookies
          </p>
        </div>
        <div className={styles.imgBook}>
          <img src={book} alt="" />
        </div>
      </div>
    </div>
  );
};

export default FooterLast;

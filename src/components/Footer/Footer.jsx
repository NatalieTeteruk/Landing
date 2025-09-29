import React from "react";
import styles from "../Footer/Footer.module.css";
import FooterSection from "./FooterSection";
import SocialLinks from "./SocialLinks";
import award20 from "../../assets/images/logo eccom award 2020.png";
import award21 from "../../assets/images/logo eccom award 2021.png";
import empresa from "../../assets/images/Logo Empresa B.png";
import cloud from "../../assets/images/image 27.png";
import cloudTxt from "../../assets/images/Group 14.png";
import saleforce from "../../assets/images/image 33.png";
import hubSpot from "../../assets/images/hubspot.png";
import aws from "../../assets/images/AWS.png";
import google from "../../assets/images/image 29.png";
import googleTxt from "../../assets/images/Group 13.png";
import iab1 from "../../assets/images/image 241 (1).png";
import iab2 from "../../assets/images/image 241.png";
import FooterLast from "./FooterLast";

const Footer = () => {
  const servicios = [
    { text: "Analítica Digital e Inteligencia Artificial", url: "#" },
    { text: "Canales digitales y Growth Haking", url: "#" },
    { text: "Consultoría CRM", url: "#" },
    { text: "Diseño de experiencia", url: "#" },
    { text: "E-commerce", url: "#" },
    { text: "Headhunting y Mentoring", url: "#" },
    { text: "Marketing Automation", url: "#" },
    { text: "Publicidad Digital", url: "#" },
  ];

  const somosNeo = [
    { text: "Sobre nosotros", url: "#" },
    { text: "Bolsa de trabajo", url: "#" },
    { text: "Guia Bcorp", url: "#" },
  ];

  const paises = [
    { text: "Perú", url: "#" },
    { text: "Colombia", url: "#" },
    { text: "Chile", url: "#" },
    { text: "México", url: "#" },
  ];

  const recursos = [
    { text: "Blog", url: "#" },
    { text: "Descargables", url: "#" },
    { text: "Cursos Gratuitos", url: "#" },
    { text: "Webinars", url: "#" },
  ];

  return (
    <div className={styles.serviceWrap}>
      <div className={styles.service}>
        <div className={styles.block1}>
          <FooterSection title="Servicios en" links={servicios} />
          <SocialLinks />
        </div>

        <div className={styles.column3}>
          <div className={styles.column3Box}>
            <FooterSection title="Somos NEO" links={somosNeo} />
          </div>
          <FooterSection title="Paises" links={paises} />
        </div>

        <div className={styles.column4}>
          <FooterSection title="Recursos" links={recursos} />
        </div>

        <div className={styles.premios}>
          <div className={styles.wrapImg}>
            <h2>Premios y reconocimientos</h2>
            <div className={styles.premiosImg}>
              <img src={award20} alt="" />
              <img src={award21} alt="" />
              <img src={empresa} alt="" />
            </div>
          </div>
          <div className={styles.somoPartners}>
            <h2>Somo partners</h2>
            <div className={styles.somoImg}>
              <div className={styles.box1}>
                <div className={styles.imgPartner}>
                  <img src={google} alt="" />
                  <img src={googleTxt} alt="" />
                </div>
                <div className={styles.imgPartner}>
                  <img src={cloud} alt="" />
                  <img src={cloudTxt} alt="" />
                </div>
                <div className={styles.imgPartner}>
                  <img src={saleforce} alt="" />
                </div>
              </div>

              <div className={styles.box2}>
                <div className={styles.imgPartner2}>
                  <img src={hubSpot} alt="" />
                </div>
                <div className={styles.imgPartner2}>
                  <img src={aws} alt="" />
                </div>
              </div>
            </div>
          </div>
          <div className={styles.wrap3}>
            <h2>Afiliaciones</h2>
            <div className={styles.afiliaciones}>
              <img src={iab1} alt="" />
              <img src={iab2} alt="" />
            </div>
          </div>
        </div>
       
      </div> 
       <FooterLast />
    </div>
  );
};

export default Footer;

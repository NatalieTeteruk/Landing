import React from "react";
import styles from "../Footer/Footer.module.css";
import youtube from "../../assets/images/youtube-fill.png";
import facebook from "../../assets/images/facebook-box-fill.png";
import linkedin from "../../assets/images/linkedin-box-fill.png";
import instagram from "../../assets/images/instagram-fill.png";

const SocialLinks = () => {
  return (
    <div className={styles.socialLink}>
      <h2 className={styles.title2}>Redes sociales</h2>
      <img src={youtube} alt="YouTube" />
      <img src={facebook} alt="Facebook" />
      <img src={linkedin} alt="LinkedIn" />
      <img src={instagram} alt="Instagram" />
    </div>
  );
};

export default SocialLinks;

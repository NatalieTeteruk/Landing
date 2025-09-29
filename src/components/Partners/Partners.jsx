import React from 'react'
import styles from '../Partners/Partners.module.css';
import google from '../../assets/images/image 29.png';
import googleTxt from '../../assets/images/Group 13.png';
import cloud from '../../assets/images/image 27.png';
import cloudTxt from '../../assets/images/Group 14.png';
import saleforce from '../../assets/images/image 33.png';
import hubSpot from '../../assets/images/hubspot.png';
import aws from '../../assets/images/AWS.png';


const Partners = () => {
  return (
    <section className={styles.partnersWrap}>
         <h2 className={styles.partnersTitle}>Somos Partners</h2>
        <div className={styles.partners}>
            <div className={styles.partnersList}>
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
                <div className={styles.imgPartner}>
                    <img src={hubSpot} alt="" />
                </div>
                <div className={styles.imgPartner}>
                    <img src={aws} alt="" />
                </div>
            </div>    
        </div>
    </section>
  )
}

export default Partners
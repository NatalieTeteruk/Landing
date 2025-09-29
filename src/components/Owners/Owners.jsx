 import React from 'react'
 import styles from '../Owners/Owners.module.css';
 import rimac from '../../assets/images/Rectangle 408.png';
 import protecta from '../../assets/images/Rectangle 409.png';
 import abbott from '../../assets/images/Rectangle 410.png';
 import semana from '../../assets/images/Rectangle 411.png';
 import interseguro from '../../assets/images/Rectangle 412.png';

 const Owners = () => {
   return (
     <section className={styles.ownersWrap}>
          <h2 className={styles.ownersTitle}>Algunas empresas que ya confían en nosotros.</h2>
         <div className={styles.owners}>
             <div className={styles.ownersList}>
                 <div className={styles.imgPartner}>
                     <img src={rimac} alt="" />
                 </div>
                 <div className={styles.imgPartner}>
                     <img src={protecta} alt="" />
                 </div>
                 <div className={styles.imgPartner}>
                     <img src={abbott} alt="" />
                 </div>
                 <div className={styles.imgPartner}>
                     <img src={semana} alt="" />
                 </div>
                 <div className={styles.imgPartner}>
                     <img src={interseguro} alt="" />
                 </div>
             </div>    
         </div>
     </section>
   )
 }
 
 export default Owners
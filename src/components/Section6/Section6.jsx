import React from 'react'
import styles from '../Section6/Section6.module.css'
import people from '../../assets/images/Group 454.png'
const Section6 = () => {
  return (
    <section className={styles.wrapSection}>
        <div className={styles.wrap}>
            <div className={styles.contentWrap}>
                <h2>Nuestro compromiso como <span>B CORP</span> </h2>
                <p>Usamos el poder de los negocios para desarrollar una economía inclusiva y sostenible; generando un triple impacto: en el ambiente, la sociedad y las personas, junto a un equipo que comparte los mismos valores.</p>
                <a href="#">Descarga nuestro informe de impacto → </a>
            </div>
            <div className={styles.imageWrap}>
                <img src={people} alt="" />
            </div>
        </div>
    </section>
  )
}

export default Section6
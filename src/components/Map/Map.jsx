import React from 'react'
import styles from '../Map/Map.module.css'
import map from '../../assets/images/Map-Latin_America.svg.png'

const Map = () => {
  return (
    <div className={styles.mapWrap}>
        <img src={map} alt="" className={styles.map} />
    </div>
  )
}

export default Map
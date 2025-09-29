// import React from 'react';
// import styles from '../Header/Header.module.css'
// import logo from '../../assets/images/Logo NEO N.png'

// const Header = () => {
//   const menuItems = ['Servicios', 'Productos', 'Recursos', 'Casos de éxito', 'Blog'];

//   return (
//     <header className={styles.header}>
//       <div className={styles.headerContainer}>
//         <div className={styles.logo}>
//           <img src={logo} alt="" className={styles.logoImage} />
//         </div>
//         <nav className={styles.navigation}>
//           <ul className={styles.menuList}>
//             {menuItems.map((item, index) => (
//               <li key={index} className={styles.menuItems}>
//                 <a href={`#${item.toLowerCase()}`} className={styles.menuLink}>
//                   {item}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </nav>
//         <div className={styles.auth}>
//           <button className={styles.registerButton}>
//            Contáctanos
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

import React, { useState } from "react";
import Select from "react-select";
import styles from "../Header/Header.module.css";
import logo from "../../assets/images/Logo NEO N.png";

import basket from "../../assets/images/Basket.png";
import consultation from "../../assets/images/Consultation.png";
import statistic from "../../assets/images/Statistic.png";
import sync from "../../assets/images/Sync.png";
import laptop from "../../assets/images/Laptop Analysis7.png";
import technicalInformation from "../../assets/images/Technical Information.png";
import rise from "../../assets/images/Rise.png";
import user from "../../assets/images/Node_user.png";


const Header = () => {
  const [serviciosSelected, setServiciosSelected] = useState(null);
  const [productosSelected, setProductosSelected] = useState(null);

  const serviciosOptions = [
    {
      value: "Canales digitales y Growth Haking",
      label: "Canales digitales y Growth Haking",
    },
    { value: "E-commerce", label: "E-commerce" },

    { value: "Headhunting y Mentoring", label: "Headhunting y Mentoring" },

    { value: "Consultoría CRM", label: "Consultoría CRM" },
    {
      value: "Analítica Digital e Inteligencia Artificial",
      label: "Analítica Digital e Inteligencia Artificial",
    },
    { value: "Diseño de experiencia", label: "Diseño de experiencia" },

    { value: "Publicidad digital", label: "Publicidad digital" },

    { value: "Marketing Automation", label: "Marketing Automation" },
  ];

  const productosOptions = [
    { value: "Neo Digital Skills", label: "Neo Digital Skills" },
    { value: "Otros", label: "Otros" }
  ];

  const simpleMenuItems = ["Recursos", "Casos de éxito", "Blog"];

  const customStyles = {
    control: (base) => ({
      ...base,
      border: "none",
      boxShadow: "none",
      backgroundColor: "transparent",
      minHeight: "50px",
      cursor: "pointer",
      fontSize: "18px",
      padding: "0",
      minWidth: "110px",
      "&:hover": {
        border: "none",
      },
    }),
    dropdownIndicator: (base) => ({
      ...base,
      padding: "0 4px",
      color: "white",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    menu: (base) => ({
      ...base,
      marginTop: "8px",
      borderRadius: "8px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      fontSize: "16px",
      minWidth: "250px",
      width: "auto",
      right: "0",
      left: "auto",
      maxHeight: "600px",
    }),
    menuList: (base) => ({
      ...base,
      padding: "8px 0",
      maxHeight: "380px",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected ? "#f0f0f0" : "white",
      color: "black",
      "&:hover": {
        backgroundColor: "#f5f5f5",
      },
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "0",
    }),
    singleValue: (base) => ({
      ...base,
      color: "white",
      margin: "0",
    }),
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <div className={styles.logo}>
          <img src={logo} alt="NEO Logo" className={styles.logoImage} />
        </div>

        <nav className={styles.navigation}>
          <ul className={styles.menuList}>
            <li className={styles.menuItems}>
              <div className={styles.selectWrapper}>
                <Select
                  options={serviciosOptions}
                  value={serviciosSelected}
                  onChange={setServiciosSelected}
                  placeholder="Servicios"
                  isSearchable={false}
                  styles={customStyles}
                  className={styles.customSelect}
                  classNamePrefix="select"
                />
              </div>
            </li>

            <li className={styles.menuItems}>
              <div className={styles.selectWrapper}>
                <Select
                  options={productosOptions}
                  value={productosSelected}
                  onChange={setProductosSelected}
                  placeholder="Productos"
                  isSearchable={false}
                  styles={customStyles}
                  className={styles.customSelect}
                  classNamePrefix="select"
                />
              </div>
            </li>

            {simpleMenuItems.map((item, index) => (
              <li key={index} className={styles.menuItems}>
                <a href={`#${item.toLowerCase()}`} className={styles.menuLink}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.auth}>
          <button className={styles.registerButton}>Contáctanos</button>
        </div>
      </div>
    </header>
  );
};

export default Header;

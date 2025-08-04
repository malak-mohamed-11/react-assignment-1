import React, { useState } from 'react';
import styles from './Portfolio.module.css';
import img1 from '../../assets/images/one.png';
import img2 from '../../assets/images/two.png';
import img3 from '../../assets/images/three.png';

const images = [img1, img2, img3, img1, img2, img3];

const Portfolio = () => {
  const [popupImg, setPopupImg] = useState(null);

  const openImage = (img) => {
    setPopupImg(img);
  };

  const closeImage = () => {
    setPopupImg(null);
  };

  return (
    <section className={styles.portfolioSection}>
      <div className="container text-center">
        <h2 className={styles.title}>PORTFOLIO COMPONENT</h2>
        <div className={styles.separator}>
          <span className={styles.line}></span>
          <i className={`fa-solid fa-star ${styles.star}`}></i>
          <span className={styles.line}></span>
        </div>
        <div className="row">
          {images.map((img, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-4">
              <div className={styles.imageBox} onClick={() => openImage(img)}>
                <img src={img} alt={`portfolio ${index}`} className="img-fluid" />
                <div className={styles.overlay}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {popupImg && (
        <div className={styles.popup} onClick={closeImage}>
          <img src={popupImg} alt="popup" className={styles.popupImg} />
        </div>
      )}
    </section>
  );
};

export default Portfolio;

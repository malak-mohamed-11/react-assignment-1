import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <>
      <footer className={styles.footerSection}>
        <div className={styles.footerTop}>
          <div className="container">
            <div className="row text-center text-white py-5">
              <div className={`col-md-4 mb-4 mb-md-0 ${styles.footerColumnSpacing}`}>
                <h4 className={styles.footerTitle}>LOCATION</h4>
                <p className={styles.footerText}>2215 John Daniel Drive</p>
                <p className={styles.footerText}>Clark, MO 65243</p>
              </div>

              <div className={`col-md-4 mb-4 mb-md-0 ${styles.footerColumnSpacing}`}>
                <h4 className={styles.footerTitle}>AROUND THE WEB</h4>
                <div className={`d-flex justify-content-center ${styles.socialIcons}`}>
                  <a href="#" className={styles.icon}><i className="fab fa-facebook-f"></i></a>
                  <a href="#" className={styles.icon}><i className="fab fa-twitter"></i></a>
                  <a href="#" className={styles.icon}><i className="fab fa-linkedin-in"></i></a>
                  <a href="#" className={styles.icon}><i className="fas fa-globe"></i></a>
                </div>
              </div>

              <div className={`col-md-4 ${styles.footerColumnSpacing}`}>
                <h4 className={styles.footerTitle}>ABOUT FREELANCER</h4>
                <p className={styles.footerText}>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.footerBottom} text-center text-white py-3`}>
          Copyright © Your Website 2021
        </div>
      </footer>
    </>
  );
};

export default Footer;

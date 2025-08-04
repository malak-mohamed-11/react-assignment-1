import React from 'react';
import styles from './About.module.css';

const About = () => {
  return (
    <section className={styles.aboutSection}>
      <div className="container">
        <h2 className={styles.title}>ABOUT COMPONENT</h2>
        <div className={styles.separator}>
          <span className={styles.line}></span>
          <i className={`fa-solid fa-star ${styles.star}`}></i>
          <span className={styles.line}></span>
        </div>
        <div className="row">
          <div className="col-md-6">
            <p className={styles.paragraph}>
              Freelancer is a free bootstrap theme created by Route. The download includes
              the complete source files including HTML, CSS, and JavaScript as well as
              optional SASS stylesheets for easy customization.
            </p>
          </div>
          <div className="col-md-6">
            <p className={styles.paragraph}>
              Freelancer is a free bootstrap theme created by Route. The download includes
              the complete source files including HTML, CSS, and JavaScript as well as
              optional SASS stylesheets for easy customization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

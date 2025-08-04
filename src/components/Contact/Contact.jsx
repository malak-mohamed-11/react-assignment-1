import React, { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  const renderInput = (label, name, type = 'text') => {
    const [value, setValue] = useState('');
    
    return (
      <div className={styles.inputGroup} key={name}>
        <input
          type={type}
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={styles.input}
        />
        <label className={`${styles.label} ${value ? styles.filled : ''}`}>
          {label} {value && ':'}
        </label>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>CONATCT SECTION</h2>
      <div className={styles.separator}>
        <span className={styles.line}></span>
        <i className={`fa-solid fa-star ${styles.star}`}></i>
        <span className={styles.line}></span>
      </div>
      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        {renderInput('userName', 'username')}
        {renderInput('userAge', 'userage')}
        {renderInput('userEmail', 'useremail')}
        {renderInput('userPassword', 'userpassword', 'password')}
        <button className={styles.button} type="submit">send Message</button>
      </form>
    </div>
  );
};

export default Contact;

import React from 'react'
import homeImage from '../../assets/images/Home.svg'
import style from './Home.module.css'

const Home = () => {
  return (
    <div className={style.header}>
      <img src={homeImage} alt="home" className={style.image} />
      <h1 className={style.title}>START FRAMEWORK</h1>
      <div className={style.line}>
        <span></span>
        <i className="fa-solid fa-star"></i>
        <span></span>
      </div>
      <h3 className={style.subtitle}>
        Graphic Artist - Web Designer - Illustrator
      </h3>
    </div>
  )
}

export default Home
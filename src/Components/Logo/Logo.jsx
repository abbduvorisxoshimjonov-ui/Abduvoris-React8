import "./Logo.module.scss";
import styles from "./Logo.module.scss";
import img1 from "../../assets/2.svg";
import img7 from "../../assets/7.svg";
import img8 from "../../assets/8.svg";
import img9 from "../../assets/9.svg";
import img10 from "../../assets/10.svg";
import img11 from "../../assets/11.svg";

function Logo() {
  return (
    <>
      <div className={styles.main3_title}>
        <img className={styles.main_img} src={img1} alt="" />
        <div className={styles.main_text}>
          <a href="">MAIN</a>
          <a href="">ABOUT</a>
          <a href="">GAME FEATURES </a>
          <a href="">SYSTEM REQUIREMENTS</a>
          <a href="">QUOTES</a>
        </div>
        <div className={styles.main3_logo}>
          <img src={img7} alt="" />
          <img src={img8} alt="" />
          <img src={img9} alt="" />
          <img src={img10} alt="" />
        </div>
      </div>
      <p className={styles.main3_border}>______________________________________________________________________________________________________________________________________________________________________</p>

      <div className={styles.main3_foter}>
        <p> © 2018 Outpost Games, Inc. All Rights Reserved</p>
        <p>Privacy Policy | Terms of Services | Code of Conduct </p>
      </div>
    </>
  );
}

export default Logo;

import styles from "./UserCard.module.scss";
import bg from "../../assets/1.svg";
import img2 from "../../assets/2.svg";
import img3 from "../../assets/3.svg";
import img4 from "../../assets/4.svg";
import img5 from "../../assets/5.svg";

function UserCard() {
  return (
    <div className={styles.photo} style={{ backgroundImage: `url(${bg})` }}>
      <div className={styles.nav_title}>
        <img className={styles.nav_img} src={img2} alt="" />

        <div className={styles.nav_text}>
          <a className={styles.nav_a} href="#">
            MAIN
          </a>
          <a className={styles.nav_a} href="#">
            ABOUT
          </a>
          <a className={styles.nav_a} href="#">
            GAME FEATURES
          </a>
          <a className={styles.nav_a} href="#">
            SYSTEM REQUIREMENTS
          </a>
          <a className={styles.nav_a} href="#">
            QUOTES
          </a>
        </div>

        <div className={styles.nav_select}>
          <select className={styles.nav_option}>
            <option>ENG</option>
            <option>RUS</option>
            <option>FRA</option>
            <option>DEU</option>
          </select>

          <div className={styles.nav_images}>
            <img src={img3} alt="" />
            <img src={img4} alt="" />
            <img src={img5} alt="" />
          </div>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.main_texts}>
          <h1 className={styles.main_h1}>SURVIVE AT ALL COSTS</h1>
          <p className={styles.main_p}>Experience new social battle royale game</p>
        </div>
        <div>
          <button className={styles.btn}>Buy Now on Steam | $14.99</button>
        </div>
      </div>
    </div>
  );
}

export default UserCard;

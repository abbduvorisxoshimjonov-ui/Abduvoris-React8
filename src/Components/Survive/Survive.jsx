import "./Survive.module.scss";
import styles from "./Survive.module.scss";
import img6 from "../../assets/6.svg";

function Survive() {
  return (
    <>
      <div className={styles.main2}>
        <img className={styles.main2_img} src={img6} alt="" />
        <div className={styles.main2_title}>
          <div className={styles.main2_text}>
            <h3>WANT TO STAY IN TOUCH?</h3>
            <h1>NEWSLETTER SUBSCRIBE </h1>
          </div>
          <p className={styles.main2_ps}>In order to start receiving our news, all you have to do is enter
            your email <br /> address. Everything else will be taken care of by
            us. We will send you emails <br /> containing information about
            game. We don’t spam.</p>
            <div className={styles.main2_click}>
                <input className={styles.main2_inp} placeholder="Your email address" type="text" />
                <button className={styles.main2_btn}>Subscribe now</button>
            </div>
        </div>
      </div>
    </>
  );
}

export default Survive;

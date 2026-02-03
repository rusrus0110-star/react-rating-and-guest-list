import { useState } from "react";
import styles from "./Rating.module.css";

function Rating() {
  const [ratingValue, setRatingValue] = useState(0);

  const ratingList = [
    "https://www.clipartmax.com/png/middle/297-2970338_rating-2-out-of-5-gold-stars.png",
    "https://www.clipartmax.com/png/middle/73-731815_stars-clipart-2-5-star-rating.png",
    "https://www.clipartmax.com/png/middle/67-676956_out-of-3-out-of-5-star-rating.png",
    "https://www.clipartmax.com/png/middle/67-676995_5-star-rating-png.png",
  ];

  return (
    <div className={styles.container}>
      <img
        src={ratingList[ratingValue]}
        alt="Rating"
        className={styles.image}
      />

      <div className={styles.buttons}>
        <button
          onClick={() => setRatingValue(0)}
          className={`${styles.button} ${
            ratingValue === 0 ? styles.active : ""
          }`}
        >
          Poor
        </button>

        <button
          onClick={() => setRatingValue(1)}
          className={`${styles.button} ${
            ratingValue === 1 ? styles.active : ""
          }`}
        >
          Fair
        </button>

        <button
          onClick={() => setRatingValue(2)}
          className={`${styles.button} ${
            ratingValue === 2 ? styles.active : ""
          }`}
        >
          Good
        </button>

        <button
          onClick={() => setRatingValue(3)}
          className={`${styles.button} ${
            ratingValue === 3 ? styles.active : ""
          }`}
        >
          Excellent
        </button>
      </div>
    </div>
  );
}

export default Rating;

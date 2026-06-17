import AirbnbBadge from "../../../../icons/AirbnbBadge";
import styles from "./ReviewCard.module.css";

function ReviewCard({ review, onPrevious, onNext }) {
  return (
    <div className={styles.reviewCard}>
      <button
        type="button"
        className={`${styles.navigationButton} ${styles.previousButton}`}
        onClick={onPrevious}
        aria-label="Show previous review"
      >
        ‹
      </button>

      <article className={styles.reviewCardContent} aria-live="polite">
        <AirbnbBadge className={styles.platformLogo} title="Airbnb review" />
        <p className={styles.score} aria-label="5 out of 5 stars">
          <span>5.0</span>
          <span className={styles.stars}>★★★★★</span>
        </p>
        <p className={styles.text}>“{review.text}”</p>
        <footer className={styles.reviewFooter}>
          <p className={styles.name}>{review.name}</p>
          <p className={styles.date}>{review.date}</p>
        </footer>
      </article>

      <button
        type="button"
        className={`${styles.navigationButton} ${styles.nextButton}`}
        onClick={onNext}
        aria-label="Show next review"
      >
        ›
      </button>
    </div>
  );
}

export default ReviewCard;

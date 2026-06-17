import styles from "./CirclePictures.module.css";

function CirclePictures({ reviews, selectedId, onImageClick }) {
  return (
    <div className={styles.reviewsComponent} aria-label="Choose a guest review">
      {reviews.map((review, position) => (
        <button
          key={review.id}
          type="button"
          className={`${styles.reviewerButton} ${
            review.id === selectedId ? styles.active : ""
          }`}
          style={{ zIndex: reviews.length - position }}
          onClick={() => onImageClick(review.id)}
          aria-label={`Show review from ${review.name}`}
          aria-pressed={review.id === selectedId}
        >
          <img
            className={styles.topReviewer}
            src={review.imageUrl}
            alt=""
          />
        </button>
      ))}
    </div>
  );
}

export default CirclePictures;

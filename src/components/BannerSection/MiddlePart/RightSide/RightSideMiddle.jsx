import { useState } from "react";
import { reviews } from "../../../../data/reviews";
import CirclePictures from "./CirclePictures/CirclePictures";
import ReviewCard from "./ReviewCard/ReviewCard";
import styles from "./RightSideMiddle.module.css";

function RightSideMiddle() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedReview = reviews[selectedIndex];

  const showReview = (id) => {
    const nextIndex = reviews.findIndex((review) => review.id === id);
    if (nextIndex >= 0) setSelectedIndex(nextIndex);
  };

  const showPrevious = () => {
    setSelectedIndex((current) => (current - 1 + reviews.length) % reviews.length);
  };

  const showNext = () => {
    setSelectedIndex((current) => (current + 1) % reviews.length);
  };

  return (
    <div className={styles.rightContent} id="reviews">
      <div className={styles.reviewSummary}>
        <p className={styles.stars}>5.0 <span>★★★★★</span></p>
        <p className={styles.numReviews}>80 verified reviews</p>
        <CirclePictures
          reviews={reviews}
          selectedId={selectedReview.id}
          onImageClick={showReview}
        />
      </div>
      <ReviewCard
        review={selectedReview}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </div>
  );
}

export default RightSideMiddle;

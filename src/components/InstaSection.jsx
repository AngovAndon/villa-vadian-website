import { useRef, useState } from "react";
import { reviews } from "../data/reviews";
import CirclePictures from "./BannerSection/MiddlePart/RightSide/CirclePictures/CirclePictures";
import ReviewCard from "./BannerSection/MiddlePart/RightSide/ReviewCard/ReviewCard";
import styles from "./InstaSection.module.css";

const storySlides = [
  {
    src: "/Story1.png",
    alt: "Villa Vadian pool and outdoor experience",
  },
  {
    src: "/Story2.png",
    alt: "Villa Vadian interior and accommodation experience",
  },
];

function InstaSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);
  const touchStartX = useRef(null);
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

  const showStory = (index) => {
    setSelectedStoryIndex((index + storySlides.length) % storySlides.length);
  };

  const showPreviousStory = () => showStory(selectedStoryIndex - 1);
  const showNextStory = () => showStory(selectedStoryIndex + 1);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const distance = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(distance) < 40) return;
    if (distance < 0) showNextStory();
    else showPreviousStory();
  };

  return (
    <>
      <section className={styles.fullSection} id="gallery">
        <div className={styles.innerContent}>
          <h2 className={styles.sectionHeader}>Discover your Experience</h2>

          <div className={styles.experienceLayout}>
            <div className={`${styles.calloutColumn} ${styles.calloutColumnLeft}`}>
              <p className={styles.callout}>
                <span aria-hidden="true">•</span> Outdoor &amp; indoor,
                <br /> day &amp; night!
              </p>
              <p className={styles.callout}>
                <span aria-hidden="true">•</span> Happy guests,
                <br /> happy Villa!
              </p>
            </div>

            <figure className={styles.mockupFrame}>
              <img
                src="/InstaStoriesMockups.png"
                alt="Villa Vadian social media gallery preview"
              />
            </figure>

            <div className={`${styles.calloutColumn} ${styles.calloutColumnRight}`}>
              <p className={styles.callout}>
                <span aria-hidden="true">•</span> Fun never ends!
              </p>
              <p className={styles.callout}>
                <span aria-hidden="true">•</span> Amenities to satisfy
                <br /> each &amp; every taste!
              </p>
            </div>
          </div>

          <a className={styles.sectionButton} href="#contact">
            Check availability
          </a>
        </div>
      </section>

      <section className={styles.secondMobileSection} id="mobile-reviews">
        <div className={styles.firstThird}>
          <div className={styles.rightContent}>
            <div className={styles.reviewSummary}>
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
        </div>

        <div className={styles.secondThird}>
          <div className={styles.header}>
            <p className={styles.headerParagraph}>Discover your Experience</p>
          </div>

          <div
            className={styles.storyCarousel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className={styles.storyArrow}
              onClick={showPreviousStory}
              aria-label="Show previous Villa Vadian story"
            >
              ‹
            </button>

            <button
              type="button"
              className={styles.storyButton}
              onClick={showNextStory}
              aria-label="Show next Villa Vadian story"
            >
              <img
                className={styles.storySlide}
                src={storySlides[selectedStoryIndex].src}
                alt={storySlides[selectedStoryIndex].alt}
              />
            </button>

            <button
              type="button"
              className={styles.storyArrow}
              onClick={showNextStory}
              aria-label="Show next Villa Vadian story"
            >
              ›
            </button>
          </div>

          <div className={styles.storyDots} aria-label="Choose Villa Vadian story">
            {storySlides.map((story, index) => (
              <button
                key={story.src}
                type="button"
                className={`${styles.storyDot} ${
                  index === selectedStoryIndex ? styles.storyDotActive : ""
                }`}
                onClick={() => showStory(index)}
                aria-label={`Show story ${index + 1}`}
                aria-pressed={index === selectedStoryIndex}
              />
            ))}
          </div>

          <p className={styles.storyHint}>Tap, swipe, or use the arrows to explore.</p>

          <div className={styles.galleryButton}>
            <a className={styles.buttonItself} href="#contact">
              Check availability
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default InstaSection;

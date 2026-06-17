import styles from "./BannerSection.module.css";
import BottomPart from "./BannerSection/BottomPart/BottomPart";
import MiddlePart from "./BannerSection/MiddlePart/MiddlePart";
import PageNav from "./BannerSection/PageNav/PageNav";

function BannerSection() {
  return (
    <header className={styles.fullBanner} id="home">
      <PageNav />
      <MiddlePart />
      <BottomPart />
    </header>
  );
}

export default BannerSection;

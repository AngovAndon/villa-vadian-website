import { useMemo, useState } from "react";
import styles from "./FooterSection.module.css";

const CONTACT_EMAIL = "angovandon@gmail.com";
const BOOKING_URL = "https://www.booking.com/hotel/mk/vadian-villa.en-gb.html";
const AIRBNB_URL = "https://www.airbnb.com/rooms/51127537";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  arrival: "",
  departure: "",
  guests: "2",
  message: "",
};

function FooterSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("");

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (status) setStatus("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.departure <= formData.arrival) {
      setStatus("Departure must be after arrival.");
      return;
    }

    const subject = encodeURIComponent(
      `Villa Vadian availability request — ${formData.name}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone || "Not provided"}`,
        `Arrival: ${formData.arrival}`,
        `Departure: ${formData.departure}`,
        `Guests: ${formData.guests}`,
        "",
        "Message:",
        formData.message || "No additional message.",
      ].join("\n")
    );

    setStatus("Your email app should open with the enquiry prepared.");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <footer className={styles.fullFooter} id="contact">
      <div className={styles.contactArea}>
        <section
          className={`${styles.contactPanel} ${isOpen ? styles.contactPanelOpen : ""}`}
          aria-label="Availability enquiry"
        >
          <button
            type="button"
            className={styles.contactHeader}
            onClick={() => setIsOpen((current) => !current)}
            aria-expanded={isOpen}
            aria-controls="availability-form"
          >
            <span>
              <strong>Contact us</strong>
              <small>Specify your desired period and number of people.</small>
            </span>
            <span
              className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
              aria-hidden="true"
            >
              ▼
            </span>
          </button>

          {isOpen && (
            <form
              id="availability-form"
              className={styles.contactForm}
              onSubmit={handleSubmit}
            >
              <div className={styles.formGrid}>
                <label>
                  Full name
                  <input type="text" name="name" value={formData.name} onChange={handleChange} autoComplete="name" required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" required />
                </label>
                <label>
                  Phone
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" />
                </label>
                <label>
                  Number of guests
                  <input type="number" name="guests" min="1" max="12" value={formData.guests} onChange={handleChange} required />
                </label>
                <label>
                  Arrival
                  <input type="date" name="arrival" min={today} value={formData.arrival} onChange={handleChange} required />
                </label>
                <label>
                  Departure
                  <input type="date" name="departure" min={formData.arrival || today} value={formData.departure} onChange={handleChange} required />
                </label>
                <label className={styles.messageField}>
                  Additional message
                  <textarea name="message" rows="4" value={formData.message} onChange={handleChange} placeholder="Tell us anything useful about your stay." />
                </label>
              </div>

              <div className={styles.formActions}>
                <p className={styles.formStatus} aria-live="polite">{status}</p>
                <button type="submit" className={styles.submitButton}>Prepare enquiry email</button>
              </div>
            </form>
          )}
        </section>
      </div>

      <div className={styles.footerBar}>
        <p>Terms of service &amp; privacy policy</p>
        <div className={styles.contactDetails}>
          <div className={styles.platformLinks} aria-label="Book Villa Vadian online">
            <a className={styles.platformLink} href={BOOKING_URL} target="_blank" rel="noreferrer">
              Booking.com
            </a>
            <a className={styles.platformLink} href={AIRBNB_URL} target="_blank" rel="noreferrer">
              Airbnb
            </a>
          </div>
          <a href="tel:+38970248358">+389 70 248 358</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <p>Villa Vadian &amp; Pool, 2026</p>
      </div>
    </footer>
  );
}

export default FooterSection;

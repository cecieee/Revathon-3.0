
import "./CTA.css";

const REGISTER_LINK = "https://forms.gle/75iz7AVxSNPN5oJw6";

export default function CTA() {
  return (
    <section className="r2-cta">
      <h2>
        <span>Ready for</span>
        Rev-a-thon <b>3.0</b>?
      </h2>

      <p>
        January 23 and 24, 2027. Join the next round of reverse engineering.
      </p>

      <a
        href={REGISTER_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Register now for REV-A-THON 3.0 (opens in a new tab)"
      >
        REGISTER NOW
        <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}

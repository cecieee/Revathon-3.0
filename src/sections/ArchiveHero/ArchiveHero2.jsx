
import { StarsBackground } from "../../components/animate-ui/backgrounds/stars";
import "./ArchiveHero.css";
import Robot3D from "./Robot/Robot3D";

export function ArchiveHero2() {
  const handleExplore = (e) => {
    e.preventDefault();
    document
      .getElementById("r2-about")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="archive-hero">

      {/* Animated starfield */}
      <StarsBackground
        starColor="#ff5268"
        className="absolute inset-0 z-0"
      />

      {/* Cosmic atmosphere */}
      <div className="archive-hero__cosmos" />

     <Robot3D/>

      {/* Foreground content */}
      <div className="archive-hero__content">
        <div className="archive-hero__edition">
          <h2>REV-A-THON 2.0</h2>
          <a href="#r2-about" onClick={handleExplore} className="archive-hero__explore">
            EXPLORE
            <span aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="1.3em"
              height="1.3em"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            >
             <path d="M12 3v17M5 13l7 7 7-7" />
            </svg>
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}

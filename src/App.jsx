
import { useState, useCallback } from "react";

import EventDetails from "./components/current/EventDetails";
import LoadingScreen from "./components/loading/LoadingScreen";
import ShojiTransition from "./components/loading/ShojiTransition";

import Navbar from "./components/Navbar";
import Countdown from "./components/current/Countdown";
import Tickets from "./components/current/Tickets";
import Organizers from "./components/current/Organizers";
import Highlights from "./pages/Highlights";
import Guidelines from "./pages/Guidelines";
import Footer from "./components/Footer";

import { awakeningArtwork } from "./assets/revathon3/footer/awakening";
import { revathon3FooterContact } from "./data/revathon3Footer";

import Hero from "./components/current/hero/hero";

import "./App.css";

function App() {
  const [stage, setStage] = useState("loading");
  const [loadingVisible, setLoadingVisible] = useState(true);
  const [heroStarted, setHeroStarted] = useState(false);

  // Loading screen finishes
  const handleLoadingComplete = useCallback(() => {
    setStage("shoji");
  }, []);

  // Shoji doors finish closing
  const handleDoorsClosed = useCallback(() => {
    setLoadingVisible(false);
  }, []);

  // Shoji doors begin opening
  const handleDoorsOpening = useCallback(() => {
    setHeroStarted(true);
  }, []);

  // Shoji transition finishes
  const handleShojiComplete = useCallback(() => {
    setStage("complete");
  }, []);

  return (
    <>
      <main className="min-h-screen bg-[#05090e] text-white">
        <Hero startAnimation={heroStarted} />

        <Navbar />

        <div id="home" className="rev-content">

          {/* Countdown */}
          <Countdown />

          {/* Event Details */}
          <EventDetails />

          {/* Registration */}
          <div id="register">
            <Tickets />
          </div>

          {/* Organizers */}
          <Organizers />

          <Highlights />

          {/* Guidelines */}
          <section id="guidelines">
            <Guidelines />
          </section>

          {/* Footer */}
          <Footer
            brand="REV-A-THON 3.0"
            tagline="Reverse. Rethink. Rebuild."
            artwork={awakeningArtwork}
            {...revathon3FooterContact}
          />

        </div>
      </main>

      {/* Loading Screen */}
      {loadingVisible && (
        <LoadingScreen
          onComplete={handleLoadingComplete}
        />
      )}

      {/* Shoji Transition */}
      {stage === "shoji" && (
        <ShojiTransition
          onDoorsClosed={handleDoorsClosed}
          onDoorsOpening={handleDoorsOpening}
          onComplete={handleShojiComplete}
        />
      )}
    </>
  );
}

export default App;

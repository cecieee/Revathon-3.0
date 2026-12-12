
import { useState, useCallback } from "react";
import EventDetails from "./components/current/EventDetails";
import LoadingScreen from "./components/loading/LoadingScreen";
import ShojiTransition from "./components/loading/ShojiTransition";

function App() {
  const [stage, setStage] = useState("loading");
  const [loadingVisible, setLoadingVisible] = useState(true);

  // Stable callbacks prevent the loading animation from restarting
  const handleLoadingComplete = useCallback(() => {
    setStage("shoji");
  }, []);

  const handleDoorsClosed = useCallback(() => {
    setLoadingVisible(false);
  }, []);

  const handleShojiComplete = useCallback(() => {
    setStage("complete");
  }, []);

  return (
    <>
      <main className="min-h-screen bg-[#05090e] text-white">
        {/* REV-A-THON website sections */}
      </main>
      <main className="min-h-screen bg-[#05090e] text-white">
       <EventDetails />
      </main>

      {loadingVisible && (
        <LoadingScreen
          onComplete={handleLoadingComplete}
        />
      )}

      {stage === "shoji" && (
        <ShojiTransition
          onDoorsClosed={handleDoorsClosed}
          onComplete={handleShojiComplete}
        />
      )}
import Navbar from './components/Navbar'
import Countdown from './components/current/Countdown'
import Tickets from './components/current/Tickets'
import Organizers from './components/current/Organizers'
import Guidelines from './pages/Guidelines'
import Footer from './components/Footer'
import { awakeningArtwork } from './assets/revathon3/footer/awakening'
import { revathon3FooterContact } from './data/revathon3Footer'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <div id="home" className="rev-content">
        {/* Hero section mounts above Countdown */}
        <Countdown />
        <div id="register">
          <Tickets />
        </div>
        <Organizers />
        <section id="guidelines">
          <Guidelines />
        </section>
        <Footer
          brand="REV-A-THON 3.0"
          tagline="Reverse. Rethink. Rebuild."
          artwork={awakeningArtwork}
          {...revathon3FooterContact}
        />
      </div>
    </>
  );
}

export default App;

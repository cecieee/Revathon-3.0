import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import LoadingScreen from './components/loading/LoadingScreen'
import ShojiTransition from './components/loading/ShojiTransition'
import ArchiveHero from './components/archive/Hero'
import Countdown from './components/current/Countdown'
import About from './components/current/About'
import EventDetails from './components/current/EventDetails'
import Tickets from './components/current/Tickets'
import Organizers from './components/current/Organizers'
import Highlights from './pages/Highlights'
import Gallery from './components/archive/Gallery'
import Guidelines from './pages/Guidelines'
import Footer from './components/Footer'
import { awakeningArtwork } from './assets/revathon3/footer/awakening'
import { revathon3FooterContact } from './data/revathon3Footer'
import './App.css'

function App() {
  const [stage, setStage] = useState('loading')
  const [loadingVisible, setLoadingVisible] = useState(true)

  const handleLoadingComplete = useCallback(() => {
    setStage('shoji')
  }, [])

  const handleDoorsClosed = useCallback(() => {
    setLoadingVisible(false)
  }, [])

  const handleShojiComplete = useCallback(() => {
    setStage('complete')
  }, [])

  return (
    <>
      <Navbar />
      <div id="home" className="rev-content">
        <ArchiveHero embedded />
        <Countdown />
        <About />
        <div id="timeline">
          <EventDetails />
        </div>
        <div id="register">
          <Tickets />
        </div>
        <Organizers />
        <Highlights />
        <Gallery />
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

      {loadingVisible && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}

      {stage === 'shoji' && (
        <ShojiTransition
          onDoorsClosed={handleDoorsClosed}
          onComplete={handleShojiComplete}
        />
      )}
    </>
  )
}

export default App

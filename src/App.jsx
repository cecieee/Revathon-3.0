import Navbar from './components/Navbar'
import Countdown from './components/current/Countdown'
import About from './components/current/About'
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
        <About />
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
  )
}

export default App

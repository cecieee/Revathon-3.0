import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import LoadingScreen from './components/loading/LoadingScreen'
import ShojiTransition from './components/loading/ShojiTransition'
import Hero from './components/current/hero/hero'
import Countdown from './components/current/Countdown'
import About from './components/current/About'
import EventDetails from './components/current/EventDetails'
import Tickets from './components/current/Tickets'
import Organizers from './components/current/Organizers'
import Highlights from './pages/Highlights'
import Gallery from './components/archive/Gallery'
import Guidelines from './pages/Guidelines'
import Revathon1 from './components/archive/Revathon1'
import Revathon2 from './pages/Revathon2'
import Footer from './components/Footer'
import { awakeningArtwork } from './assets/revathon3/footer/awakening'
import { revathon3FooterContact } from './data/revathon3Footer'
import './App.css'

const EDITION_HASHES = {
  '#revathon-1': 'revathon-1',
  '#revathon-2': 'revathon-2',
}

function getViewFromHash(hash) {
  return EDITION_HASHES[hash] || 'home'
}

function App() {
  const [stage, setStage] = useState('loading')
  const [loadingVisible, setLoadingVisible] = useState(true)
  const [heroStarted, setHeroStarted] = useState(false)
  const [view, setView] = useState(() =>
    typeof window !== 'undefined' ? getViewFromHash(window.location.hash) : 'home',
  )
  const [pendingScrollTarget, setPendingScrollTarget] = useState(null)

  const handleLoadingComplete = useCallback(() => {
    setStage('shoji')
  }, [])

  const handleDoorsClosed = useCallback(() => {
    setLoadingVisible(false)
  }, [])

  const handleDoorsOpening = useCallback(() => {
    setHeroStarted(true)
  }, [])

  const handleShojiComplete = useCallback(() => {
    setStage('complete')
  }, [])

  const navigateToHash = useCallback((href) => {
    if (!href || !href.startsWith('#')) return
    const nextView = getViewFromHash(href)

    if (window.location.hash !== href) {
      window.history.pushState(null, '', href)
    }

    if (nextView !== 'home') {
      setView(nextView)
      setPendingScrollTarget(null)
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    setView('home')
    setPendingScrollTarget(href.slice(1))
  }, [])

  const handleNavbarNavigate = useCallback(
    (event, item) => {
      const href = item?.href
      if (!href || !href.startsWith('#')) return

      const nextView = getViewFromHash(href)
      if (nextView !== 'home' || view !== 'home') {
        event.preventDefault()
        navigateToHash(href)
      }
    },
    [navigateToHash, view],
  )

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash
      const nextView = getViewFromHash(hash)
      setView(nextView)

      if (nextView !== 'home') {
        setPendingScrollTarget(null)
        window.scrollTo({ top: 0, behavior: 'auto' })
      } else if (hash.startsWith('#') && hash.length > 1) {
        setPendingScrollTarget(hash.slice(1))
      }
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (view !== 'home' || !pendingScrollTarget) return

    const id = pendingScrollTarget
    const rafId = requestAnimationFrame(() => {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
      setPendingScrollTarget(null)
    })

    return () => cancelAnimationFrame(rafId)
  }, [view, pendingScrollTarget])

  return (
    <>
      <Navbar onNavigate={handleNavbarNavigate} />

      {view === 'revathon-1' && (
        <div className="rev-content">
          <Revathon1 />
        </div>
      )}

      {view === 'revathon-2' && (
        <div id="revathon-2" className="rev-content">
          <Revathon2 />
        </div>
      )}

      {view === 'home' && (
        <div id="home" className="rev-content">
          <Hero startAnimation={heroStarted} />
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
        </div>
      )}

      <Footer
        brand="REV-A-THON 3.0"
        tagline="Reverse. Rethink. Rebuild."
        artwork={awakeningArtwork}
        {...revathon3FooterContact}
      />

      {loadingVisible && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}

      {stage === 'shoji' && (
        <ShojiTransition
          onDoorsClosed={handleDoorsClosed}
          onDoorsOpening={handleDoorsOpening}
          onComplete={handleShojiComplete}
        />
      )}
    </>
  )
}

export default App

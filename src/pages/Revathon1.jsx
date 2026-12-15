import { ArchiveHero } from '../sections/ArchiveHero/ArchiveHero';
import Stats from '../sections/Revathon1/Stats'
import About from '../sections/Revathon1/About'
import Memories from '../sections/Revathon1/Memories'
import Winners from '../sections/Revathon1/Winners'
import Partners from '../sections/Revathon1/Partners'
import CTA from '../sections/Revathon1/CTA'

export default function Revathon1() {
  return (
    <>
      <ArchiveHero/>
      <Stats />
      <About />
      <Memories />
      <Winners />
      <Partners />
      <CTA />
    </>
  )
}
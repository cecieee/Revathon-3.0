import { ArchiveHero2 } from '../sections/ArchiveHero/ArchiveHero2';
import Stats from '../sections/Revathon2/Stats'
import About from '../sections/Revathon2/About'
import Memories from '../sections/Revathon2/Memories'
import Winners from '../sections/Revathon2/Winners'
import Partners from '../sections/Revathon2/Partners'
import CTA from '../sections/Revathon2/CTA'

export default function Revathon2() {
  return (
    <>
      <ArchiveHero2/>
      <Stats />
      <About />
      <Memories />
      <Winners />
      <Partners />
      <CTA />
    </>
  )
}
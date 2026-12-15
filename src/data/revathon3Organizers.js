import ieee from '../assets/revathon3/organizers/ieee.webp'
import ieeeSbCec from '../assets/revathon3/organizers/ieee-sb-cec.webp'
import ras from '../assets/revathon3/organizers/ras.webp'
import zentroniq from '../assets/revathon3/organizers/zentroniq.webp'
import arinjo from '../assets/revathon3/organizers/arinjo-logo.webp'


export const organizerLogos = [
  { id: 'ieee', name: 'IEEE', src: ieee, width: 224, height: 66, accent: 'blue' },
  { id: 'ieee-sb-cec', name: 'IEEE Student Branch CEC', src: ieeeSbCec, width: 422, height: 114, accent: 'red' },
  { id: 'ras', name: 'IEEE Robotics and Automation Society', src: ras, width: 256, height: 95, accent: 'green' },
]

export const previewPartnerLogos = [
  {
    id: 'zentroniq',
    name: 'Zentroniq',
    src: zentroniq,
    width: 612,
    height: 312,
    tag: 'HARDWARE PARTNER',
    accent: 'green',
    href: 'https://zentroniq.in',
  },
  {
    id: 'arinjo',
    name: 'Arinjo',
    src: arinjo,
    width: 2172,
    height: 724,
    href: 'https://arinjo.in',
  },
]

export const partnerLogos = previewPartnerLogos

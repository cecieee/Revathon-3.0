import ieee from '../assets/revathon3/organizers/ieee.png'
import ieeeSbCec from '../assets/revathon3/organizers/ieee-sb-cec.png'
import ras from '../assets/revathon3/organizers/ras.png'
import arinjo from '../assets/revathon3/organizers/arinjo.svg'
import zentroniq from '../assets/revathon3/organizers/zentroniq.png'


export const organizerLogos = [
  { id: 'ieee', name: 'IEEE', src: ieee, width: 224, height: 66, accent: 'blue' },
  { id: 'ieee-sb-cec', name: 'IEEE Student Branch CEC', src: ieeeSbCec, width: 422, height: 114, accent: 'red' },
  { id: 'ras', name: 'IEEE Robotics and Automation Society', src: ras, width: 256, height: 95, accent: 'green' },
]

export const previewPartnerLogos = [
  {
    id: 'arinjo',
    name: 'Arinjo',
    src: arinjo,
    width: 360,
    height: 96,
    tag: 'PARTNER',
    accent: 'red',
    href: 'https://arinjo.in',
  },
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
]

export const partnerLogos = previewPartnerLogos

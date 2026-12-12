export const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    href: '#home',
  },
  {
    id: 'about',
    label: 'About',
    href: '#about',
  },
  {
    id: 'timeline',
    label: 'Timeline',
    href: '#timeline',
  },
  {
    id: 'editions',
    label: 'Editions',
    children: [
      {
        id: 'rev-1',
        label: 'REV-A-THON 1.0',
        href: 'https://revathon-black.vercel.app/',
        external: true,
      },
      {
        id: 'rev-2',
        label: 'REV-A-THON 2.0',
        href: 'https://revathon.cecieee.org/',
        external: true,
      },
      {
        id: 'highlights',
        label: 'Highlights',
        href: '#highlights',
      },
      {
        id: 'gallery',
        label: 'Gallery',
        href: '#gallery',
      },
    ],
  },
  {
    id: 'guidelines',
    label: 'Guidelines',
    href: '#guidelines',
  },
]

export const NAV_CTA = {
  id: 'register',
  label: 'Register',
  href: '#register',
}

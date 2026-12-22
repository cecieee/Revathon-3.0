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
    id: 'guidelines',
    label: 'Guidelines',
    href: '#guidelines',
  },
  {
    id: 'editions',
    label: 'Editions',
    children: [
      {
        id: 'rev-1',
        label: 'REV-A-THON 1.0',
        href: '#revathon-1',
      },
      {
        id: 'rev-2',
        label: 'REV-A-THON 2.0',
        href: '#revathon-2',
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
]

export const NAV_CTA = {
  id: 'register',
  label: 'Register',
  href: 'https://forms.gle/75iz7AVxSNPN5oJw6',
  external: true,
}

type PublicProject = {
  number: string
  name: string
  description: string
  tech: string[]
  repo: string
  live?: string
  art: string
  mark: string
  artLabel: string
}

type UrlOnlyProject = {
  urlOnly: true
  url: string
}

export type Project = PublicProject | UrlOnlyProject

export const projects: Project[] = [
  {
    number: '01',
    name: 'GI-Meet',
    description: 'A communication platform for chat, voice and video calls, group meetings, stories, rooms, and live streaming.',
    tech: ['React', 'Firebase', 'LiveKit', 'Node.js'],
    repo: 'https://github.com/ghalibkamal7/GI-Meet',
    live: 'https://gimeet.vercel.app',
    art: 'meet',
    mark: 'GI',
    artLabel: 'Real-time communication',
  },
  {
    number: '02',
    name: 'GIPlayer',
    description: 'A media PWA for HLS streaming and local playback, with subtitles, gesture controls, offline support, and a private library.',
    tech: ['React', 'TypeScript', 'HLS.js', 'PWA', 'Capacitor'],
    repo: 'https://github.com/ghalibkamal7/giplayer',
    live: 'https://giplayer.vercel.app',
    art: 'player',
    mark: '▶',
    artLabel: 'Media, made personal',
  },
  {
    number: '03',
    name: 'MatchUp',
    description: 'A 3D vintage matchbox card game, brought to life with an animated village setting and audio.',
    tech: ['JavaScript', 'Three.js', 'GSAP', 'Howler.js', 'Vite'],
    repo: 'https://github.com/ghalibkamal7/MatchUp',
    art: 'matchup',
    mark: '03',
    artLabel: 'A classic card game',
  },
  {
    number: '04',
    name: 'InstaTrack',
    description: 'A web app for viewing Instagram stories, highlights, reels, and posts.',
    tech: ['React', 'JavaScript', 'Express', 'Vite'],
    repo: 'https://github.com/ghalibkamal7/instatrack',
    art: 'instatrack',
    mark: '@',
    artLabel: 'Social media utility',
  },
  {
    number: '05',
    name: 'Sahil Chowmein',
    description: 'A restaurant website for the Sahil Chowmein fast-food experience.',
    tech: ['Next.js', 'React'],
    repo: 'https://github.com/ghalibkamal7/sahilchowmein',
    live: 'https://sahilchowmein.vercel.app',
    art: 'sahil',
    mark: 'SC',
    artLabel: 'Hot wok, fast drop',
  },
  {
    number: '06',
    name: 'GI LINK',
    description: 'A FastAPI app that checks public media links and retrieves available downloads with yt-dlp.',
    tech: ['Python', 'FastAPI', 'yt-dlp'],
    repo: 'https://github.com/ghalibkamal7/gilink',
    live: 'https://gilinkdl.vercel.app',
    art: 'gilink',
    mark: '↗',
    artLabel: 'Public media links',
  },
  {
    number: '07',
    name: 'VibeKart',
    description: 'A mobile-first reseller storefront for listing products at a custom markup, with seller tools and customer requests.',
    tech: ['Expo', 'React Native', 'TypeScript', 'Firebase', 'Cloudflare Workers'],
    repo: 'https://github.com/ghalibkamal7/vibekart',
    live: 'https://vibekaart.vercel.app',
    art: 'vibekart',
    mark: 'VK',
    artLabel: 'Social commerce',
  },
  {
    number: '08',
    name: 'AIEF Quiz',
    description: 'A mobile-first quiz and exam-practice PWA with subject and chapter navigation, bookmarks, and current affairs.',
    tech: ['JavaScript', 'Firebase', 'PWA'],
    repo: 'https://github.com/ghalibkamal7/gkworldaief',
    live: 'https://gkworldaief.vercel.app',
    art: 'aief',
    mark: 'AI',
    artLabel: 'Practice and progress',
  },
  {
    number: '09',
    name: 'Teen Patti Pro',
    description: 'A browser-based Teen Patti card game with Firebase authentication and online features.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    repo: 'https://github.com/ghalibkamal7/teenpattigame',
    live: 'https://ghalibkamal7.github.io/teenpattigame/',
    art: 'teenpatti',
    mark: 'TP',
    artLabel: 'Play a hand',
  },
  {
    urlOnly: true,
    url: 'https://givault.pages.dev',
  },
  {
    urlOnly: true,
    url: 'https://deluxebaraat.vercel.app',
  },
  {
    urlOnly: true,
    url: 'https://ahadasadullah.vercel.app',
  },
  {
    urlOnly: true,
    url: 'https://ghalibintelligence.vercel.app',
  },
]

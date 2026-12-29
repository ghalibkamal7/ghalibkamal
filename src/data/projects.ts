export type ProjectArt =
  | 'meet'
  | 'player'
  | 'matchup'
  | 'instatrack'
  | 'sahil'
  | 'gilink'
  | 'vibekart'
  | 'aief'
  | 'teenpatti'
  | 'cbt'
  | 'kingoftricks'
  | 'gione'

export type ProjectCategory = 'fullstack' | 'games' | 'tools'

type ProjectDetails = {
  name: string
  description: string
  tech: string[]
  category: ProjectCategory
  repo?: string
  live?: string
  art: ProjectArt
  artLabel: string
}

type UrlOnlyProject = {
  urlOnly: true
  url: string
  domain: string
}

export type Project = ProjectDetails | UrlOnlyProject

export const projects: Project[] = [
  {
    name: 'GI-Meet',
    description: 'A communication platform for chat, voice and video calls, group meetings, stories, rooms, and live streaming.',
    tech: ['React', 'Firebase', 'LiveKit', 'Node.js'],
    category: 'fullstack',
    repo: 'https://github.com/ghalibkamal7/GI-Meet',
    live: 'https://gimeet.vercel.app',
    art: 'meet',
    artLabel: 'Real-time communication',
  },
  {
    name: 'GIPlayer',
    description: 'A media PWA for HLS streaming and local playback, with subtitles, gesture controls, offline support, and a private library.',
    tech: ['React', 'TypeScript', 'HLS.js', 'PWA', 'Capacitor'],
    category: 'tools',
    repo: 'https://github.com/ghalibkamal7/giplayer',
    live: 'https://giplayer.vercel.app',
    art: 'player',
    artLabel: 'Media, made personal',
  },
  {
    name: 'MatchUp',
    description: 'A 3D vintage matchbox card game, brought to life with an animated village setting and audio.',
    tech: ['JavaScript', 'Three.js', 'GSAP', 'Howler.js', 'Vite'],
    category: 'games',
    repo: 'https://github.com/ghalibkamal7/MatchUp',
    art: 'matchup',
    artLabel: 'A classic card game',
  },
  {
    name: 'InstaTrack',
    description: 'A web app for viewing Instagram stories, highlights, reels, and posts.',
    tech: ['React', 'JavaScript', 'Express', 'Vite'],
    category: 'tools',
    repo: 'https://github.com/ghalibkamal7/instatrack',
    art: 'instatrack',
    artLabel: 'Social media utility',
  },
  {
    name: 'Sahil Chowmein',
    description: 'A restaurant website for the Sahil Chowmein fast-food experience.',
    tech: ['Next.js', 'React'],
    category: 'fullstack',
    repo: 'https://github.com/ghalibkamal7/sahilchowmein',
    live: 'https://sahilchowmein.vercel.app',
    art: 'sahil',
    artLabel: 'Hot wok, fast drop',
  },
  {
    name: 'GI LINK',
    description: 'A FastAPI app that checks public media links and retrieves available downloads with yt-dlp.',
    tech: ['Python', 'FastAPI', 'yt-dlp'],
    category: 'tools',
    repo: 'https://github.com/ghalibkamal7/gilink',
    live: 'https://gilinkdl.vercel.app',
    art: 'gilink',
    artLabel: 'Public media links',
  },
  {
    name: 'VibeKart',
    description: 'A mobile-first reseller storefront for listing products at a custom markup, with seller tools and customer requests.',
    tech: ['Expo', 'React Native', 'TypeScript', 'Firebase', 'Cloudflare Workers'],
    category: 'fullstack',
    repo: 'https://github.com/ghalibkamal7/vibekart',
    live: 'https://vibekaart.vercel.app',
    art: 'vibekart',
    artLabel: 'Social commerce',
  },
  {
    name: 'AIEF Quiz',
    description: 'A mobile-first quiz and exam-practice PWA with subject and chapter navigation, bookmarks, and current affairs.',
    tech: ['JavaScript', 'Firebase', 'PWA'],
    category: 'fullstack',
    repo: 'https://github.com/ghalibkamal7/gkworldaief',
    live: 'https://gkworldaief.vercel.app',
    art: 'aief',
    artLabel: 'Practice and progress',
  },
  {
    name: 'Teen Patti Pro',
    description: 'A browser-based Teen Patti card game with Firebase authentication and online features.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    category: 'games',
    repo: 'https://github.com/ghalibkamal7/teenpattigame',
    live: 'https://ghalibkamal7.github.io/teenpattigame/',
    art: 'teenpatti',
    artLabel: 'Play a hand',
  },
  {
    name: 'GIT CBT',
    description: 'A computer-based test application for exams.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'tools',
    art: 'cbt',
    artLabel: 'Computer-based testing',
  },
  {
    name: 'King of Tricks',
    description: 'A four-player, team-based online trick-taking card game.',
    tech: ['React', 'TypeScript', 'Vite', 'Firebase', 'Tailwind CSS'],
    category: 'games',
    art: 'kingoftricks',
    artLabel: 'Online card game',
  },
  {
    name: 'GI.ONE',
    description: 'An AI-powered study assistant.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    category: 'tools',
    live: 'https://ghalibintelligence.vercel.app',
    art: 'gione',
    artLabel: 'AI-powered study assistant',
  },
  {
    urlOnly: true,
    url: 'https://givault.pages.dev',
    domain: 'givault.pages.dev',
  },
  {
    urlOnly: true,
    url: 'https://deluxebaraat.vercel.app',
    domain: 'deluxebaraat.vercel.app',
  },
  {
    urlOnly: true,
    url: 'https://ahadasadullah.vercel.app',
    domain: 'ahadasadullah.vercel.app',
  },
]

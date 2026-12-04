// Unified social profiles and dedicated project URLs.

export const SOCIAL_LINKS = {
  email: 'mennikiran@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mennikiran',
  whatsapp: 'https://wa.me/919390227632',
  githubTech: {
    label: 'GitHub · Tech (@kiran-web-development)',
    shortLabel: 'Tech',
    handle: '@kiran-web-development',
    url: 'https://github.com/kiran-web-development',
  },
  githubPersonal: {
    label: 'GitHub · Personal (@mennikiran)',
    shortLabel: 'Personal',
    handle: '@mennikiran',
    // The personal handle could not be independently verified; keep the known public profile until confirmed.
    url: 'https://github.com/kiran-web-development',
  },
  instagramTech: {
    label: 'Instagram · Tech (@mennitechtips)',
    shortLabel: 'Tech',
    handle: '@mennitechtips',
    url: 'https://www.instagram.com/mennitechtips/',
  },
  instagramPersonal: {
    label: 'Instagram · Personal (@mennikiran)',
    shortLabel: 'Personal',
    handle: '@mennikiran',
    url: 'https://www.instagram.com/mennikiran/',
  },
} as const;

export const HERO_LINKS = {
  kiranMomentsGallery: 'https://github.com/kiran-web-development/KMG',
  btechMemories: 'https://github.com/kiran-web-development/CYNOSURE-2K25-TELE-HEALTH',
} as const;

export const PROJECT_DEDICATED_LINKS = {
  aiMedicalImageSystem: {
    githubUrl: 'https://github.com/kiran-web-development/rapid-medical-vision',
    liveUrl: 'https://rapid-medical-vision.vercel.app/',
  },
  kmgPhotographyGallery: {
    githubUrl: 'https://github.com/kiran-web-development/KMG',
    liveUrl: '#todo-kmg-gallery-live-url',
  },
  cynosureHackathonProject: {
    githubUrl: 'https://github.com/kiran-web-development/CYNOSURE-2K25-TELE-HEALTH',
    liveUrl: 'https://kiran-web-development.github.io/CYNOSURE-2K25-TELE-HEALTH/',
  },
} as const;

export function isTodoPlaceholderUrl(url: string): boolean {
  return !url || url.startsWith('#todo-');
}

export function isCircularRootUrl(url?: string): boolean {
  if (!url) return true;
  const normalized = url.trim().replace(/\/+$/, '').toLowerCase();
  return (
    normalized === 'https://menni.in' ||
    normalized === 'http://menni.in' ||
    normalized === 'https://www.menni.in' ||
    normalized === 'http://www.menni.in' ||
    normalized === 'https://github.com/kiran-web-development'
  );
}

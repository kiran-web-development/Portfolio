// Unified social profiles and dedicated project URLs

export const SOCIAL_LINKS = {
  email: 'mennikiran@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mennikiran',
  whatsapp: 'https://wa.me/919390227632',
  // Reconciled Tech vs. Personal handles so visitors know which account each link opens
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
  // TODO: Replace with the dedicated live URL for Kiran Moments Gallery (formerly looped to https://menni.in)
  kiranMomentsGallery: '#todo-kiran-moments-gallery-url',
  // TODO: Confirm whether Btech-Memories lives under kiran-web-development or mennikiran
  btechMemories: 'https://github.com/mennikiran/Btech-Memories',
} as const;

export const PROJECT_DEDICATED_LINKS = {
  aiMedicalImageSystem: {
    // TODO: Confirm exact GitHub repository URL for AI Medical Image System
    githubUrl: 'https://github.com/kiran-web-development/ai-medical-image-system',
    // TODO: Replace with dedicated live deployment URL for AI Medical Image System
    liveUrl: '#todo-ai-medical-live-url',
  },
  kmgPhotographyGallery: {
    // TODO: Confirm exact GitHub repository URL for KMG Photography Gallery
    githubUrl: 'https://github.com/kiran-web-development/kmg-photography-gallery',
    // TODO: Replace with dedicated live deployment URL for KMG Photography Gallery
    liveUrl: '#todo-kmg-gallery-live-url',
  },
  cynosureHackathonProject: {
    githubUrl: 'https://github.com/kiran-web-development/Btech-Memories',
    // TODO: Replace with dedicated live deployment URL for Cynosure Hackathon Project if hosted separately
    liveUrl: 'https://github.com/kiran-web-development/Btech-Memories',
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
    normalized === 'https://github.com/kiran-web-development' ||
    normalized === 'https://github.com/kiran-web-development'
  );
}

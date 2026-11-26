import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityProjectId = import.meta.env.VITE_SANITY_PROJECT_ID || 'm8kn9rzo';
export const sanityDataset = import.meta.env.VITE_SANITY_DATASET || 'production';

export const sanityClient = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  useCdn: false, // Set to false for instant updates on publish
  apiVersion: '2024-01-01',
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: Parameters<typeof builder.image>[0] | null | undefined) {
  if (!source) return '';
  return builder.image(source).url();
}

export interface SanityHeroData {
  title?: string;
  description?: string;
  resumeFileUrl?: string;
  profileImageUrl?: string;
}

export interface SanityAboutData {
  title?: string;
  aboutText?: string;
  moonImageUrl?: string;
  legoImageUrl?: string;
  decorObject1Url?: string;
  decorObject2Url?: string;
}

export interface SanitySkillCategory {
  num?: string;
  title: string;
  icon?: string;
  skills?: string[];
  description: string;
}

export interface SanityProject {
  num?: string;
  name: string;
  category: string;
  description: string;
  tags?: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  initialLikes?: number;
}

export interface SanityBlogDoc {
  _id: string;
  slug?: { current?: string };
  title: string;
  category: string;
  readTime: string;
  date: string;
  imageUrl?: string;
  status?: 'published' | 'draft';
  views?: number;
  likes?: number;
  content: string;
  reviews?: Array<{
    name: string;
    rating: number;
    comment: string;
    date: string;
  }>;
}

export interface SanityUser {
  id: string;
  name?: string;
  email?: string;
}

export function createSanityWriteClient(token: string) {
  return sanityClient.withConfig({
    token,
    useCdn: false,
  });
}

/** Verifies a Sanity API write/editor token against Sanity's authenticated /users/me endpoint. */
export async function verifySanityToken(token: string): Promise<SanityUser> {
  const trimmed = token.trim();
  if (!trimmed) {
    throw new Error('Please enter a Sanity API token.');
  }

  const client = createSanityWriteClient(trimmed);
  const user = await client.request<SanityUser>({ uri: '/users/me' });
  if (!user || !user.id) {
    throw new Error('Could not verify Sanity user session for this token.');
  }
  return user;
}

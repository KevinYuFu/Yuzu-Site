import raw from '../../content/home.yaml';
import { readContent, z } from '../core/content-file';
import { identity } from './identity';

const data = readContent(
  'content/home.yaml',
  z.strictObject({
    description: z.string().min(1),
    portrait_alt: z.string().min(1),
    bio_link: z.string().min(1),
  }),
  raw,
);

export const homeDescription = data.description;

/** Main Hub profile: Yu's portrait and bio teaser. */
export interface HubProfile {
  photo: {
    /** Smallest first. Width in px. */
    sources: { src: string; width: number }[];
    width: number;
    height: number;
    alt: string;
  };
  name: string;
  chineseName: typeof identity.chineseName;
  bio: string;
  /** Where the full bio lives. */
  bioHref: string;
  bioLink: string;
}

export const hubProfile: HubProfile = {
  photo: {
    sources: [
      { src: '/images/yu-sitting-900.webp', width: 400 },
      { src: '/images/yu-sitting-1600.webp', width: 711 },
    ],
    width: 711,
    height: 1600,
    alt: data.portrait_alt,
  },
  name: identity.personalName,
  chineseName: identity.chineseName,
  bio: identity.mainBio,
  bioHref: '/about',
  bioLink: data.bio_link,
};

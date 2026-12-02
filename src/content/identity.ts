/**
 * Reads content/identity.yaml: names and bios, written once.
 * Edit the YAML file, not this one.
 *
 * This file does not use readContent, because readContent fills
 * {tokens} from the values read here.
 */
import { z } from 'astro/zod';
import raw from '../../content/identity.yaml';

const schema = z.strictObject({
  name: z.string().min(1),
  artist_name: z.string().min(1),
  chinese_name: z.string().min(1),
  main_bio: z.string().min(1),
  artist_bio: z.string().min(1),
});

const result = schema.safeParse(raw);
if (!result.success) {
  throw new Error(`content/identity.yaml has a problem:\n${z.prettifyError(result.error)}`);
}
const data = result.data;

export const identity = {
  personalName: data.name,
  artistName: data.artist_name,
  /** Latin wordmark. Same name as `artistName`, HUD spelling. */
  artistMark: data.artist_name.toUpperCase(),
  chineseName: {
    text: data.chinese_name,
    lang: 'zh-Hant',
  } as const,
  /** Main Hub and About. */
  mainBio: data.main_bio,
  /** EPK bio on the artist page. */
  artistBio: data.artist_bio,
};

/** Home joins the artist name and the personal name. Any other page is that page title, then the artist name. */
export function pageTitle(page?: string): string {
  return page
    ? `${page} — ${identity.artistName}`
    : `${identity.artistName} — ${identity.personalName}`;
}

export const homeDescription =
  `${identity.personalName} (${identity.artistName}): software, music production, mixing and mastering, teaching, and the Rivals event.`;

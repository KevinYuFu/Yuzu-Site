/**
 * Reads content/teacher.yaml, the Teacher page's words.
 * Edit the YAML file, not this one. This file only checks its shape.
 */
import raw from '../../../content/teacher.yaml';
import { copy, readContent, z } from '../../core/content-file';
import type { TextValue, TileIcon } from '../../core/types';

const icon = z.enum(['apps', 'wave', 'fader', 'keys', 'mark', 'id', 'ping']);
const optional = z
  .string()
  .nullish()
  .transform((value) => value?.trim() || undefined);

const schema = z.object({
  title: z.string(),
  nav_label: z.string(),
  mark: z.string(),
  kana: z.string(),
  description: z.string(),
  lede: z.string(),
  home_blurb: z.string(),
  home_tile: z.object({ subtitle: z.string(), status: z.string() }),
  approach: copy('teaching approach, 2–3 sentences'),
  classes: z
    .array(
      z.object({
        id: z.string().regex(/^[a-z0-9-]+$/, 'only a-z, 0-9 and dashes, no spaces'),
        title: z.string(),
        kana: z.string(),
        icon,
        fact: optional,
        blurb: copy('one line about this class'),
        what_i_teach: copy('topics'),
        who_its_for: copy("who it's for / levels"),
        format: copy('in person or online'),
      }),
    )
    .min(1),
});

const data = readContent('content/teacher.yaml', schema, raw);

/** Fills defineSection (titles, tile lines). */
export const content = {
  navLabel: data.nav_label,
  title: data.title,
  mark: data.mark,
  kana: data.kana,
  signal: 'SIG.EDU // ACADEMY.SYS',
  description: data.description,
  lede: data.lede,
  homeBlurb: data.home_blurb,
  tile: data.home_tile,
};

/** One class tile. `id` is the URL; `code` is HUD chrome, numbered by position. */
export interface TeachTile {
  id: string;
  code: string;
  title: string;
  kana: string;
  fact?: string;
  blurb: TextValue;
  icon: TileIcon;
  /** Class page fields. */
  what_i_teach: TextValue;
  who_its_for: TextValue;
  format: TextValue;
}

/** Landing page copy. */
export const teacher = {
  approach: data.approach,
  tiles: data.classes.map(
    (item, i): TeachTile => ({ ...item, code: `EDU-${String(i + 1).padStart(2, '0')}` }),
  ),
};

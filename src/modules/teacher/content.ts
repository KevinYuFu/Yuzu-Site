import raw from '../../../content/teacher.yaml';
import { copy, pageFields, readContent, z } from '../../core/content-file';
import type { TextValue, TileIcon } from '../../core/types';

const icon = z.enum(['apps', 'wave', 'fader', 'keys', 'mark', 'id', 'ping']);
const optional = z
  .string()
  .nullish()
  .transform((value) => value?.trim() || undefined);

const schema = z.object({
  ...pageFields,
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
  labels: z.strictObject({
    approach: z.string(),
    approach_kana: z.string(),
    classes: z.string(),
    classes_kana: z.string(),
    choose: z.string(),
    view: z.string(),
    view_kana: z.string(),
    details: z.string(),
    what_i_teach: z.string(),
    who_its_for: z.string(),
    format: z.string(),
    back: z.string(),
    description: z.string(),
  }),
});

const data = readContent('content/teacher.yaml', schema, raw);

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
  labels: data.labels,
  tiles: data.classes.map(
    (item, i): TeachTile => ({ ...item, code: `EDU-${String(i + 1).padStart(2, '0')}` }),
  ),
};

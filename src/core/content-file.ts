/**
 * Helpers for the editable files in /content.
 *
 * A module imports its YAML file, describes the expected shape with `z`,
 * and calls `readContent`. A typo or a missing field stops the build with
 * the file name and the field.
 */
import { z } from 'astro/zod';
import { identity } from '../content/identity';
import type { Block, FieldRow, TextValue } from './types';

export { z };

/** Written: shown as is. Empty: shown as `[placeholder: hint]`. */
const toText = (value: string | null | undefined, hint: string): TextValue => {
  const written = value?.trim();
  return written ? { text: written } : { text: hint, placeholder: true };
};

/** A piece of copy that shows a placeholder when left empty. */
export const copy = (hint: string) =>
  z
    .string()
    .nullish()
    .transform((value) => toText(value, hint));

/**
 * Words in {braces} that a content file may use. Names stay written
 * once, in src/content/identity.ts.
 */
const tokens: Record<string, string> = {
  '{name}': identity.personalName,
  '{artist}': identity.artistName,
  '{artist_mark}': identity.artistMark,
  '{chinese_name}': identity.chineseName.text,
  '{main_bio}': identity.mainBio,
  '{artist_bio}': identity.artistBio,
};

function fillTokens(value: unknown): unknown {
  if (typeof value === 'string') {
    return value.replace(/\{[a-z_]+\}/g, (token) => tokens[token] ?? token);
  }
  if (Array.isArray(value)) return value.map(fillTokens);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, fillTokens(item)]));
  }
  return value;
}

/**
 * Check `data` against `schema`, after filling the {tokens} above.
 * Throws a readable error that names the file.
 */
export function readContent<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(fillTokens(data));
  if (!result.success) {
    throw new Error(`${file} has a problem:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

/** The fields at the top of every page file: headings, menu name, home tile. */
export const pageFields = {
  title: z.string(),
  nav_label: z.string(),
  mark: z.string(),
  kana: z.string(),
  description: z.string(),
  lede: z.string(),
  home_blurb: z.string(),
  home_tile: z.object({ subtitle: z.string(), status: copy('status') }),
};

/**
 * `label: value` lines. An empty value shows as `[placeholder: label]`.
 * Order is kept as written.
 */
const fields = z
  .record(z.string(), z.string().nullish())
  .transform((rows): FieldRow[] =>
    Object.entries(rows).map(([label, value]) => ({ label, value: toText(value, label.toLowerCase()) })),
  );

/**
 * Page blocks for the shared section layout. The block type comes from
 * the keys written: `text` is a paragraph, `fields` a list of label/value
 * lines, `cards` a stack of cards, `note` a short aside, and `pages`
 * a list of links to the other pages of that kind (identity or utility).
 */
const block = z.union([
  z
    .strictObject({ heading: z.string(), text: z.string().nullish() })
    .transform((b): Block => ({ kind: 'copy', heading: b.heading, body: toText(b.text, b.heading.toLowerCase()) })),
  z
    .strictObject({ heading: z.string(), fields })
    .transform((b): Block => ({ kind: 'fields', heading: b.heading, items: b.fields })),
  z
    .strictObject({
      heading: z.string(),
      cards: z.array(z.strictObject({ title: z.string().nullish(), fields })).min(1),
    })
    .transform(
      (b): Block => ({
        kind: 'stack',
        heading: b.heading,
        items: b.cards.map((card) => ({ title: toText(card.title, 'title'), rows: card.fields })),
      }),
    ),
  z.strictObject({ note: z.string() }).transform((b): Block => ({ kind: 'note', body: { text: b.note } })),
  z
    .strictObject({ heading: z.string(), pages: z.enum(['identity', 'utility']) })
    .transform((b): Block => ({ kind: 'registry', heading: b.heading, lanes: [b.pages] })),
], {
  error: 'each block needs "heading" plus one of "text", "fields", "cards" or "pages", or only "note". Check the spelling.',
});

export const blocks = z.array(block);

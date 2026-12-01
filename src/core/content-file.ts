/**
 * Helpers for the editable files in /content.
 *
 * A module imports its YAML file, describes the expected shape with `z`,
 * and calls `readContent`. A typo or a missing field stops the build with
 * the file name and the field, instead of shipping a broken page.
 */
import { z } from 'astro/zod';
import type { TextValue } from './types';

export { z };

/**
 * A piece of copy that may still be blank.
 * Filled in: shown as written. Left empty: shown as `[placeholder: hint]`.
 */
export const copy = (hint: string) =>
  z
    .string()
    .nullish()
    .transform((value): TextValue => {
      const written = value?.trim();
      return written ? { text: written } : { text: hint, placeholder: true };
    });

/** Check `data` against `schema`. Throws a readable error that names the file. */
export function readContent<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`${file} has a problem:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

/**
 * Reads content/software.yaml, the Software page's words.
 * Edit the YAML file, not this one. This file only checks its shape.
 *
 * `content` fills defineSection (titles, tile lines).
 * `resume` is the resume the page prints. The name comes from
 * src/content/identity.ts.
 */
import raw from '../../../content/software.yaml';
import { identity } from '../../content/identity';
import { readContent, z } from '../../core/content-file';

const optional = z
  .string()
  .nullish()
  .transform((value) => value?.trim() || undefined);
const lines = z.array(z.string()).min(1);

const schema = z.object({
  title: z.string(),
  nav_label: z.string(),
  mark: z.string(),
  kana: z.string(),
  description: z.string(),
  lede: z.string(),
  home_blurb: z.string(),
  home_tile: z.object({ subtitle: z.string(), status: z.string() }),
  resume_title: z.string(),
  pdf: optional,
  links: z.array(z.object({ label: z.string(), text: z.string(), link: optional })),
  languages: lines,
  tools: lines,
  experience: z.array(
    z.object({ company: z.string(), position: z.string(), time: z.string(), points: lines }),
  ),
  projects: z.array(
    z.object({
      id: z.string().regex(/^[a-z0-9-]+$/, 'only a-z, 0-9 and dashes, no spaces'),
      name: z.string(),
      time: z.string(),
      points: lines,
    }),
  ),
  education: z.object({ school: z.string(), lines }),
});

const data = readContent('content/software.yaml', schema, raw);

/** Fills defineSection (titles, tile lines). */
export const content = {
  navLabel: data.nav_label,
  title: data.title,
  mark: data.mark,
  kana: data.kana,
  signal: 'SIG.APP // FRUIT.SYS',
  description: data.description.replaceAll('{name}', identity.personalName),
  lede: data.lede,
  homeBlurb: data.home_blurb,
  tile: data.home_tile,
};

export interface ResumeRole { company: string; position: string; time: string; points: string[] }
export interface ResumeProject { slug: string; name: string; time: string; points: string[] }
export interface ResumeLink { label: string; text: string; href?: string }

const [nameAccent, ...nameRest] = identity.personalName.split(' ');

/** The resume the Software page prints. ResumeView.astro only renders it. */
export const resume = {
  name: { accent: nameAccent, rest: nameRest.join(' ') },
  title: data.resume_title,
  links: data.links.map(({ label, text, link }): ResumeLink => ({ label, text, href: link })),
  skills: { languages: data.languages, tools: data.tools },
  experience: data.experience satisfies ResumeRole[],
  projects: data.projects.map(({ id, ...rest }): ResumeProject => ({ slug: id, ...rest })),
  education: data.education,
  /** Public PDF of the resume. Empty => disabled placeholder button. */
  pdf: data.pdf ?? null,
};

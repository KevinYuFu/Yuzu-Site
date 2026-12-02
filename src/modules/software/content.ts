import raw from '../../../content/software.yaml';
import { identity } from '../../content/identity';
import { pageFields, readContent, z } from '../../core/content-file';

const optional = z
  .string()
  .nullish()
  .transform((value) => value?.trim() || undefined);
const lines = z.array(z.string()).min(1);

const schema = z.object({
  ...pageFields,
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
  labels: z.strictObject({
    download_pdf: z.string(),
    experience: z.string(),
    experience_kana: z.string(),
    skills: z.string(),
    skills_kana: z.string(),
    languages: z.string(),
    tools: z.string(),
    projects: z.string(),
    projects_kana: z.string(),
    education: z.string(),
    education_kana: z.string(),
    view: z.string(),
    view_kana: z.string(),
    view_project: z.string(),
    more_projects: z.string(),
    project_kana: z.string(),
    showcase: z.string(),
    back: z.string(),
    description: z.string(),
  }),
});

const data = readContent('content/software.yaml', schema, raw);

export const content = {
  navLabel: data.nav_label,
  title: data.title,
  mark: data.mark,
  kana: data.kana,
  signal: 'SIG.APP // FRUIT.SYS',
  description: data.description,
  lede: data.lede,
  homeBlurb: data.home_blurb,
  tile: data.home_tile,
};

export interface ResumeRole { company: string; position: string; time: string; points: string[] }
export interface ResumeProject { slug: string; name: string; time: string; points: string[] }
export interface ResumeLink { label: string; text: string; href?: string }

const [nameAccent, ...nameRest] = identity.personalName.split(' ');

export const resume = {
  name: { accent: nameAccent, rest: nameRest.join(' ') },
  title: data.resume_title,
  links: data.links.map(({ label, text, link }): ResumeLink => ({ label, text, href: link })),
  skills: { languages: data.languages, tools: data.tools },
  experience: data.experience satisfies ResumeRole[],
  projects: data.projects.map(({ id, ...rest }): ResumeProject => ({ slug: id, ...rest })),
  education: data.education,
  labels: data.labels,
  /** Public PDF of the resume. Empty => disabled placeholder button. */
  pdf: data.pdf ?? null,
};

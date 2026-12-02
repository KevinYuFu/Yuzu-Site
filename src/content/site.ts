import raw from '../../content/site.yaml';
import { readContent, z } from '../core/content-file';

export const siteLabels = readContent(
  'content/site.yaml',
  z.strictObject({
    skip_link: z.string().min(1),
    home_link: z.string().min(1),
    menu: z.string().min(1),
    pager: z.string().min(1),
  }),
  raw,
);

import raw from '../../content/not-found.yaml';
import { readContent, z } from '../core/content-file';

export const notFound = readContent(
  'content/not-found.yaml',
  z.strictObject({
    title: z.string().min(1),
    mark: z.string().min(1),
    kana: z.string().min(1),
    description: z.string().min(1),
    message: z.string().min(1),
    home_link: z.string().min(1),
  }),
  raw,
);

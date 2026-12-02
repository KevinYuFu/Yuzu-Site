import raw from '../../../content/about.yaml';
import { blocks, pageFields, readContent, z } from '../../core/content-file';

const data = readContent('content/about.yaml', z.object({ ...pageFields, lede: z.string(), blocks }), raw);

export const content = {
  navLabel: data.nav_label,
  title: data.title,
  mark: data.mark,
  kana: data.kana,
  signal: 'SIG.BIO // YU.SYS',
  description: data.description,
  lede: data.lede,
  tile: data.home_tile,
  blocks: data.blocks,
};

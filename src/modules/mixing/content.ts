import raw from '../../../content/mixing.yaml';
import { blocks, pageFields, readContent, z } from '../../core/content-file';

const data = readContent('content/mixing.yaml', z.object({ ...pageFields, blocks }), raw);

export const content = {
  navLabel: data.nav_label,
  title: data.title,
  mark: data.mark,
  kana: data.kana,
  signal: 'SIG.MIX // MASTER.SYS',
  description: data.description,
  lede: data.lede,
  homeBlurb: data.home_blurb,
  tile: data.home_tile,
  blocks: data.blocks,
};

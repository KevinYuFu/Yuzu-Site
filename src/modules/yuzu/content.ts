/**
 * Reads content/yuzu.yaml, the artist page's words.
 * Edit the YAML file, not this one. This file only checks its shape.
 */
import raw from '../../../content/yuzu.yaml';
import { identity } from '../../content/identity';
import { blocks, pageFields, readContent, z } from '../../core/content-file';

const data = readContent('content/yuzu.yaml', z.object({ ...pageFields, blocks }), raw);

/** Fills defineSection (titles, tile lines, blocks). */
export const content = {
  navLabel: data.nav_label,
  title: data.title,
  mark: data.mark,
  kana: data.kana,
  signal: `SIG.AUD // ${identity.artistMark}.SYS`,
  description: data.description,
  lede: data.lede,
  homeBlurb: data.home_blurb,
  tile: data.home_tile,
  blocks: data.blocks,
};

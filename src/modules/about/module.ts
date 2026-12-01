import { defineSection } from '../../core/define';
import { content } from './content';

/** About wiring: route, order, and home tile. Words are in content/about.yaml. */
export const section = defineSection({
  id: 'about',
  slug: 'about',
  order: 6,
  lane: 'utility',
  index: '06',
  navLabel: content.navLabel,
  title: content.title,
  mark: content.mark,
  kana: content.kana,
  signal: content.signal,
  description: content.description,
  lede: content.lede,
  homeBlurb: content.homeBlurb,
  tile: {
    size: 'small',
    col: 9,
    row: 6,
    colSpan: 2,
    rowSpan: 3,
    code: 'MOD-06',
    subtitle: content.tile.subtitle,
    status: content.tile.status,
    watermark: '06',
    icon: 'id',
  },
  blocks: content.blocks,
});

export { default as View } from '../../components/section/SectionView.astro';

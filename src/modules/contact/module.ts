/** Wiring for the Contact page: route, order, and home tile. */
import { defineSection } from '../../core/define';
import { content } from './content';

export const section = defineSection({
  id: 'contact',
  slug: 'contact',
  order: 7,
  lane: 'utility',
  index: '07',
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
    col: 11,
    row: 6,
    colSpan: 2,
    rowSpan: 3,
    code: 'MOD-07',
    subtitle: content.tile.subtitle,
    status: content.tile.status,
    watermark: '07',
    icon: 'ping',
  },
  blocks: content.blocks,
});

export { default as View } from '../../components/section/SectionView.astro';

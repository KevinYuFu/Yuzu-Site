import { defineSection } from '../../core/define';
import { content } from './content';

/** Rivals wiring: route, order, and home tile. Words are in content/rivals.yaml. */
export const section = defineSection({
  id: 'rivals',
  slug: 'rivals',
  order: 5,
  lane: 'identity',
  index: '05',
  navLabel: content.navLabel,
  title: content.title,
  mark: content.mark,
  kana: content.kana,
  signal: content.signal,
  description: content.description,
  lede: content.lede,
  homeBlurb: content.homeBlurb,
  tile: {
    size: 'mid',
    col: 5,
    row: 6,
    colSpan: 4,
    rowSpan: 3,
    code: 'MOD-05',
    subtitle: content.tile.subtitle,
    status: content.tile.status,
    watermark: '05',
    icon: 'mark',
  },
  blocks: content.blocks,
});

export { default as View } from '../../components/section/SectionView.astro';

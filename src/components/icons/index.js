import { h } from 'vue'

const icon = (paths) => ({
  props: {
    size: { default: 16 },
    strokeWidth: { default: 2 },
    class: { default: '' },
  },
  render() {
    return h(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        width: this.size,
        height: this.size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': this.strokeWidth,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        class: this.class,
      },
      paths.map((d) =>
        typeof d === 'string'
          ? h('path', { d })
          : h(d.tag, d.attrs)
      )
    )
  },
})

export const IconSearch = icon([
  { tag: 'circle', attrs: { cx: '11', cy: '11', r: '8' } },
  { tag: 'path', attrs: { d: 'm21 21-4.3-4.3' } },
])

export const IconPlus = icon([
  { tag: 'path', attrs: { d: 'M5 12h14' } },
  { tag: 'path', attrs: { d: 'M12 5v14' } },
])

export const IconChevronLeft = icon([
  { tag: 'path', attrs: { d: 'm15 18-6-6 6-6' } },
])

export const IconChevronRight = icon([
  { tag: 'path', attrs: { d: 'm9 18 6-6-6-6' } },
])

export const IconLogOut = icon([
  { tag: 'path', attrs: { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' } },
  { tag: 'polyline', attrs: { points: '16 17 21 12 16 7' } },
  { tag: 'line', attrs: { x1: '21', y1: '12', x2: '9', y2: '12' } },
])

export const IconEye = icon([
  { tag: 'path', attrs: { d: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' } },
  { tag: 'circle', attrs: { cx: '12', cy: '12', r: '3' } },
])

export const IconEyeOff = icon([
  { tag: 'path', attrs: { d: 'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24' } },
  { tag: 'line', attrs: { x1: '1', y1: '1', x2: '23', y2: '23' } },
])

export const IconX = icon([
  { tag: 'line', attrs: { x1: '18', y1: '6', x2: '6', y2: '18' } },
  { tag: 'line', attrs: { x1: '6', y1: '6', x2: '18', y2: '18' } },
])

export const IconCheck = icon([
  { tag: 'polyline', attrs: { points: '20 6 9 12 4 16' } },
])

export const IconAlertCircle = icon([
  { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
  { tag: 'line', attrs: { x1: '12', y1: '8', x2: '12', y2: '12' } },
  { tag: 'line', attrs: { x1: '12', y1: '16', x2: '12.01', y2: '16' } },
])

export const IconInfo = icon([
  { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
  { tag: 'line', attrs: { x1: '12', y1: '16', x2: '12', y2: '12' } },
  { tag: 'line', attrs: { x1: '12', y1: '8', x2: '12.01', y2: '8' } },
])

export const IconPackage = icon([
  { tag: 'line', attrs: { x1: '16.5', y1: '9.4', x2: '7.5', y2: '4.21' } },
  { tag: 'path', attrs: { d: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' } },
  { tag: 'polyline', attrs: { points: '3.27 6.96 12 12.01 20.73 6.96' } },
  { tag: 'line', attrs: { x1: '12', y1: '22.08', x2: '12', y2: '12' } },
])

export const IconRefreshCw = icon([
  { tag: 'polyline', attrs: { points: '23 4 23 10 17 10' } },
  { tag: 'polyline', attrs: { points: '1 20 1 14 7 14' } },
  { tag: 'path', attrs: { d: 'M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15' } },
])

export const IconShoppingBag = icon([
  { tag: 'path', attrs: { d: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z' } },
  { tag: 'line', attrs: { x1: '3', y1: '6', x2: '21', y2: '6' } },
  { tag: 'path', attrs: { d: 'M16 10a4 4 0 0 1-8 0' } },
])

export const IconImage = icon([
  { tag: 'rect', attrs: { x: '3', y: '3', width: '18', height: '18', rx: '2' } },
  { tag: 'circle', attrs: { cx: '8.5', cy: '8.5', r: '1.5' } },
  { tag: 'polyline', attrs: { points: '21 15 16 10 5 21' } },
])

export const IconLoader = {
  props: {
    size: { default: 16 },
    strokeWidth: { default: 2 },
    class: { default: '' },
  },
  render() {
    const lines = [
      [12, 2, 12, 6],
      [12, 18, 12, 22],
      [4.93, 4.93, 7.76, 7.76],
      [16.24, 16.24, 19.07, 19.07],
      [2, 12, 6, 12],
      [18, 12, 22, 12],
      [4.93, 19.07, 7.76, 16.24],
      [16.24, 7.76, 19.07, 4.93],
    ]
    return h(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        width: this.size,
        height: this.size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': this.strokeWidth,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        class: ['animate-spin-slow', this.class],
      },
      lines.map(([x1, y1, x2, y2]) =>
        h('line', { x1, y1, x2, y2 })
      )
    )
  },
}

export const IconTag = icon([
  { tag: 'path', attrs: { d: 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z' } },
  { tag: 'line', attrs: { x1: '7', y1: '7', x2: '7.01', y2: '7' } },
])
const paths = {
  copy: '<rect x="8" y="8" rx="2" width="13" height="13"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  quadrant: '<path d="M3 3v18h18M12 3v18M3 12h18"/><circle cx="7.5" cy="7" r="1.4" fill="currentColor"/><circle cx="17" cy="5" r="1.5" fill="currentColor"/><circle cx="15.5" cy="16.5" r="1.4" fill="currentColor"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  list: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  retail: '<path d="M4 7h16l1 14H3L4 7zm5 2V6a3 3 0 1 1 6 0v3"/>',
  restaurant: '<path d="M3 3v5a4 4 0 0 0 8 0V3M7 3v18M20 21V3c-4 2-5 6-5 11h5"/>',
  cafe: '<path d="M3 8h14v7a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V8zm14 1h2a3 3 0 1 1 0 6h-2M6 2v2m4-2v2m4-2v2"/>',
  pub: '<path d="M4 8v11a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8m0 2h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2M8 11v6m5-6v6M4 8a2.5 2.5 0 0 1 2-4.6A3.6 3.6 0 0 1 12 3a3 3 0 0 1 4 1.1A2.2 2.2 0 0 1 17 8H4Z"/>',
  takeaway: '<path d="M3 9h18l-3 12H6L3 9ZM5 9 3 5h8l2 4m1-2 4-5m-1 5 5-3M7 10l9 10"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  compare: '<rect x="2.5" y="4" width="7.5" height="16" rx="1.8"/><rect x="14" y="4" width="7.5" height="16" rx="1.8"/>',
  filters: '<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.3"/><circle cx="15" cy="17" r="2.3"/>',
  external: '<path d="M6 18 18 6M6 6h12v12"/>',
  right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  left: '<path d="M4 12h16m-9-7-7 7 7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  tick: '<path d="m4 12 5 5L20 6"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  link: '<path d="m9.5 14.5 5-5m-3-3 2-2a4.95 4.95 0 0 1 7 7l-3 3a5 5 0 0 1-6 1m1 2-2 2a4.95 4.95 0 0 1-7-7l3-3a5 5 0 0 1 6-1"/>',
  star: '<path fill="currentColor" d="m12 2 3 6.4 7 .9-5.1 4.9 1.3 7-6.2-3.4-6.2 3.4 1.3-7L2 9.3l7-.9z"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.57.1.78-.25.78-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.75 2.69 1.24 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18 1.84-.51 3.87-.51 5.74 0 2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.68 5.39-5.24 5.68.42.36.78 1.06.78 2.14v3.15c0 .3.21.66.79.55A11.5 11.5 0 0 0 12 .7Z"/>'
}

export function icon(name, size = 18) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`
}
export function locationLabel(p) {
  return `<span class="location"><img src="/flags/${p.country}.svg" width="19" height="13" alt="">${p.base ? p.base + ', ' : ''}${p.country}</span>`
}
export function logo(p) {
  return `<img class="logo" src="/brands/${p.id}.webp" width="50" height="50" alt="">`
}
export const systemPath = p => `/systems/${p.id}/`
export function visit(p) {
  return `<a class="visit" href="${Object.values(p.sources)[0]}" target="_blank" rel="noopener${p.promoted ? ' sponsored' : ''}">Visit ${p.name} ${icon('external',16)}</a>`
}
export const offlineInfo = p => p.offline || 'Check offline support with the provider.'

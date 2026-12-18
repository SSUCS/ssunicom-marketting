import { LOGO_VIEWBOX, MARK_STOPS, MARK_VIEWBOX, WORDMARK_FILL, WORDMARK_PATH } from '@/components/layout/Logo'

export const LOGO_FILES = {
  'ssucs-mark.svg': { label: 'Crown mark, colour', tone: 'dark', wordmark: false },
  'ssucs-mark-white.svg': { label: 'Crown mark, for dark backgrounds', tone: 'light', wordmark: false },
  'ssucs-logo.svg': { label: 'Full logo, colour', tone: 'dark', wordmark: true },
  'ssucs-logo-white.svg': { label: 'Full logo, for dark backgrounds', tone: 'light', wordmark: true },
} as const

export type LogoFile = keyof typeof LOGO_FILES

// Download names from before the rename to SSUCS, so old links still work.
export const LEGACY_LOGO_FILES: Record<string, LogoFile> = {
  'ssunicom-mark.svg': 'ssucs-mark.svg',
  'ssunicom-mark-white.svg': 'ssucs-mark-white.svg',
  'ssunicom-logo.svg': 'ssucs-logo.svg',
  'ssunicom-logo-white.svg': 'ssucs-logo-white.svg',
}

// The crown's 3.6-unit round strokes (MARK_PATHS) expanded into one filled outline with paper.js booleans; it
// matches the strokes to within 0.01% of their pixels. Design tools keep a stroke's width when you resize, so the
// files use this outline and the crown stays in proportion at any size.
const MARK_OUTLINE = 'M117.09,94.53l-14.59,-8.44l-20.63,19.8zM76.8,77.22l0,24.81l14.6,-30.65zM100.2,83.31l-5.15,-11.24l-14.19,29.8zM49.8,83.31l19.34,18.57l-14.19,-29.8zM73.2,77.22l-14.6,-5.84l14.6,30.65zM32.91,94.53l35.21,11.36l-20.63,-19.8zM97.55,68.88l5.41,11.79l26.25,-25.2zM120.53,92.36l12.72,-35.79l-28.04,26.92zM29.47,92.36l15.32,-8.87l-28.04,-26.92zM52.45,68.88l-31.66,-13.41l26.25,25.2zM123.21,95.56c-0.18,0.56 -0.63,0.99 -1.2,1.16l-46.42,14.97c-0.19,0.06 -0.38,0.1 -0.59,0.1c-0.21,0 -0.41,-0.04 -0.59,-0.1l-46.42,-14.97c-0.56,-0.17 -1.01,-0.6 -1.2,-1.16l-15.97,-44.92c-0.08,-0.2 -0.12,-0.42 -0.12,-0.64c0,-0.99 0.81,-1.8 1.8,-1.8c0.26,0 0.51,0.06 0.74,0.16l40.71,17.24l19.39,-42.31c0.28,-0.64 0.91,-1.09 1.65,-1.09c0.74,0 1.38,0.45 1.65,1.09l19.39,42.31l40.71,-17.24c0.23,-0.1 0.48,-0.16 0.74,-0.16c0.99,0 1.8,0.81 1.8,1.8c0,0.23 -0.04,0.44 -0.12,0.64zM57.28,66.97l15.92,6.37v-41.09zM92.72,66.97l-15.92,-34.73v41.09z'

// Builds a standalone SVG of the logo for download. Every part is a filled vector shape (no fonts, no strokes), so
// it looks the same in a browser, Figma or Illustrator at any zoom or size. The layers are named crown and SSUCS,
// and a file opens at twice the logo's units: 268 × 188 for the crown, 702 × 188 for the full logo.
export function logoSvg(file: LogoFile) {
  const { tone, wordmark } = LOGO_FILES[file]
  const [a, b, c] = MARK_STOPS[tone]
  const grad = `<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="12" y1="110" x2="138" y2="24"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>`
  const mark = `<path id="crown" d="${MARK_OUTLINE}" fill="url(#g)"/>`
  const name = wordmark ? `<path id="SSUCS" d="${WORDMARK_PATH}" fill="${WORDMARK_FILL[tone]}"/>` : ''
  const viewBox = wordmark ? LOGO_VIEWBOX : MARK_VIEWBOX
  const [, , w = 0, h = 0] = viewBox.split(' ').map(Number)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${w * 2}" height="${h * 2}">${grad}${mark}${name}</svg>`
}

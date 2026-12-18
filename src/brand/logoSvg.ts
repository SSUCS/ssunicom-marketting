import { MARK_PATHS, MARK_STOPS, MARK_VIEWBOX } from '@/components/layout/Logo'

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

// Builds a standalone SVG of the logo. The wordmark uses Figtree, so install it to view the full logo exactly.
// The name matches the site's <Logo>: 60 units tall (64% of the mark), 28 units from it, caps centred on the mark.
// textLength pins it to Figtree's width, so a fallback font is squeezed to fit rather than clipped.
export function logoSvg(file: LogoFile) {
  const { tone, wordmark } = LOGO_FILES[file]
  const [a, b, c] = MARK_STOPS[tone]
  const grad = `<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="12" y1="110" x2="138" y2="24"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>`
  const mark = `<g fill="none" stroke="url(#g)" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${MARK_PATHS.map((d) => `<path d="${d}"/>`).join('')}</g>`
  if (!wordmark) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}" width="268" height="188">${grad}${mark}</svg>`
  }
  const name = tone === 'light' ? '#ffffff' : '#13294b'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 20 352 94" width="704" height="188">${grad}${mark}<text x="170" y="88" font-family="Figtree, Arial, sans-serif" font-weight="800" font-size="60" letter-spacing="-1.5" textLength="187" lengthAdjust="spacingAndGlyphs" fill="${name}">SSUCS</text></svg>`
}

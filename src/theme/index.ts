// Design tokens, taken from the website's app/src/styles/tokens.css.
// Brand pair from ATL's palette sheet: orange PANTONE 158 C, blue PANTONE 298 C.

export const colors = {
  cyan: '#29c1db',
  cyanDeep: '#0e7f95',
  cyanInk: '#06525f',
  cyanTint: '#e3f6fa',
  orange: '#f47c20',
  orangeDeep: '#d55f0b',
  orangeTint: '#fde9d8',
  red: '#e0342a',

  cream: '#f6efe1',
  creamWarm: '#fbf6ec',
  creamDeep: '#ece1cd',
  paper: '#ffffff',
  ink: '#121012',
  inkSoft: '#1c191c',
  inkMute: '#6d6a6d',
  line: 'rgba(18, 16, 18, 0.12)',
} as const

export const fonts = {
  display: 'Anton_400Regular',
  body: 'Manrope_500Medium',
  bodySemi: 'Manrope_600SemiBold',
  bodyBold: 'Manrope_700Bold',
  bodyHeavy: 'Manrope_800ExtraBold',
} as const

/**
 * Line height for the display font (Anton). Anton's capitals sit high and its
 * natural line is 1.5× the size; a line much under 1.2× cuts the tops of the
 * letters off on iPhone. 1.25× keeps them whole without spreading lines apart.
 */
export const displayLineHeight = (fontSize: number) => Math.round(fontSize * 1.25)

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28, xxxl: 40 } as const

export const radius = { sm: 8, md: 14, lg: 20, pill: 999 } as const

/** Apple's minimum comfortable touch target. */
export const TOUCH = 48

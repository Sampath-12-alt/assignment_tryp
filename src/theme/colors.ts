export const colors = {
  // Primary — Tryp.com signature orange
  primary: '#E8612D',
  primaryDark: '#D4551F',
  primaryLight: '#F07A4A',
  primaryGradient: ['#E8612D', '#D4551F'] as const,
  primarySoft: 'rgba(232, 97, 45, 0.08)',
  primarySoftBorder: 'rgba(232, 97, 45, 0.2)',

  // Backgrounds
  background: '#F5F5F7',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceSecondary: '#F8F8FA',

  // Text
  text: '#1A1A1A',
  textSecondary: '#5F6368',
  textTertiary: '#9AA0A6',
  textOnPrimary: '#FFFFFF',
  textOnImage: '#FFFFFF',

  // Accents
  gold: '#F4B400',
  goldLight: '#FDD835',
  success: '#0F9D58',
  successSoft: '#E6F4EA',
  info: '#4285F4',
  infoSoft: '#E8F0FE',

  // Borders & Shadows
  border: '#E0E0E0',
  borderLight: '#F0F0F0',
  shadow: 'rgba(0, 0, 0, 0.06)',
  shadowMedium: 'rgba(0, 0, 0, 0.1)',
  shadowDark: 'rgba(0, 0, 0, 0.16)',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.35)',
  overlayLight: 'rgba(0, 0, 0, 0.12)',
  overlayDark: 'rgba(0, 0, 0, 0.55)',

  // Category tabs — Tryp style
  categoryActive: '#E8612D',
  categoryInactive: 'transparent',
  categoryTextActive: '#E8612D',
  categoryTextInactive: '#5F6368',
  categoryUnderline: '#E8612D',

  // Action buttons
  heartActive: '#E8612D',
  heartInactive: '#5F6368',
  actionBg: 'rgba(255,255,255,0.95)',
  actionBorder: '#E0E0E0',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  dot: '#9AA0A6',
  dotActive: '#1A1A1A',
  timeline: '#D0D0D0',
} as const;

export type ColorToken = keyof typeof colors;

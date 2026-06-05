// Tibox design tokens — matches the HTML prototype exactly

export const Colors = {
  // Primary green
  gold: '#6FB23A',
  goldHi: '#59951F',
  goldLo: '#4C8019',
  goldDark: '#8FD14F', // dark mode variant
  goldGrad: ['#8FD14F', '#7AC143', '#62A82E'] as const,

  // Accents
  blue: '#2E6FB5',
  cyan: '#2BABE2',
  coral: '#EF6B5E',

  // Light theme
  light: {
    bg: '#FBFCFA',
    bg2: '#FFFFFF',
    surface: 'rgba(34,46,24,0.045)',
    surfaceHi: 'rgba(34,46,24,0.085)',
    surfaceLo: 'rgba(34,46,24,0.025)',
    border: 'rgba(34,46,24,0.11)',
    borderHi: 'rgba(34,46,24,0.22)',
    track: 'rgba(34,46,24,0.10)',
    text: '#2B2D2A',
    wordmark: '#3A3B3D',
    textDim: 'rgba(43,45,42,0.62)',
    textMute: 'rgba(43,45,42,0.40)',
    gold: '#6FB23A',
    goldHi: '#59951F',
    goldLo: '#4C8019',
    goldSoftBg: 'rgba(122,193,67,0.12)',
    goldSoftBorder: 'rgba(122,193,67,0.34)',
    success: '#2563B0',
    successBg: 'rgba(46,111,181,0.10)',
    successBorder: 'rgba(46,111,181,0.30)',
    appBg: '#E9EEE3',
    navBg: 'rgba(255,255,255,0.92)',
    shadowCard: '0 2px 6px rgba(34,46,24,0.05)',
    shadowGold: '0 8px 24px rgba(122,193,67,0.30)',
  },

  // Dark theme
  dark: {
    bg: '#161A16',
    bg2: '#1E231E',
    surface: 'rgba(255,255,255,0.045)',
    surfaceHi: 'rgba(255,255,255,0.08)',
    surfaceLo: 'rgba(255,255,255,0.025)',
    border: 'rgba(255,255,255,0.09)',
    borderHi: 'rgba(255,255,255,0.17)',
    track: 'rgba(255,255,255,0.10)',
    text: '#F2F5EF',
    wordmark: '#F2F5EF',
    textDim: 'rgba(242,245,239,0.62)',
    textMute: 'rgba(242,245,239,0.38)',
    gold: '#8FD14F',
    goldHi: '#A6E06A',
    goldLo: '#6FB23A',
    goldSoftBg: 'rgba(143,209,79,0.10)',
    goldSoftBorder: 'rgba(143,209,79,0.24)',
    success: '#5AB7F0',
    successBg: 'rgba(90,183,240,0.12)',
    successBorder: 'rgba(90,183,240,0.30)',
    appBg: '#0C100C',
    navBg: 'rgba(26,30,26,0.86)',
    shadowCard: 'none',
    shadowGold: '0 8px 24px rgba(143,209,79,0.30)',
  },
} as const;

export type ThemeColors = {
  bg: string; bg2: string; surface: string; surfaceHi: string; surfaceLo: string;
  border: string; borderHi: string; track: string;
  text: string; wordmark: string; textDim: string; textMute: string;
  gold: string; goldHi: string; goldLo: string;
  goldSoftBg: string; goldSoftBorder: string;
  success: string; successBg: string; successBorder: string;
  appBg: string; navBg: string; shadowCard: string; shadowGold: string;
};

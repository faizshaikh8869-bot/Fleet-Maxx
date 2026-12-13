export const colors = {
  background: '#ffffff',
  surface: '#ffffff',
  foreground: '#171717',
  muted: '#fafafa',
  muted2: '#f4f4f5',
  mutedForeground: '#737373',
  border: '#e5e5e5',
  borderSoft: '#efefef',
  borderStrong: '#d4d4d4',
  input: '#e5e5e5',

  accent: '#0a72ef',
  accentHover: '#0857c2',
  accentForeground: '#ffffff',
  accentSubtle: '#e6f0fe',

  danger: '#ff5b4f',
  dangerSubtle: '#fff1f0',
  dangerBorder: '#ffd6d2',
  warning: '#b45309',
  warningSubtle: '#fffbeb',
  warningBorder: '#fde68a',
  warningDot: '#f59e0b',
  success: '#15803d',
  successSubtle: '#f0fdf4',
  successBorder: '#bbf7d0',
  sky: '#0369a1',
  skySubtle: '#f0f9ff',

  highlight: '#de1d8d',
  highlightSubtle: '#fdf0f8',
  highlightBorder: '#f9c9e5',

  ai: '#6d4aff',
  aiSubtle: '#f1edff',

  chart1: '#171717',
  chart2: '#0369a1',
  chart3: '#0a72ef',
  chart4: '#a3a3a3',
  chart5: '#d4d4d4',

  rail: '#ffffff',
  railElevated: '#fafafa',
  railForeground: '#171717',
  railMuted: '#737373',
  scrim: 'rgba(10, 10, 10, 0.3)',
} as const;

export type ColorToken = keyof typeof colors;

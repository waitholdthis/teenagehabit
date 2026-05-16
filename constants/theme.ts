export const colors = {
  background: '#0B0B14',
  card: '#13131F',
  cardElevated: '#1B1B2A',
  muted: '#171724',
  border: '#252538',

  foreground: '#E8E8F2',

  primary: '#7C3AED',
  primaryLight: 'rgba(124,58,237,0.15)',
  secondary: '#A78BFA',

  accent: '#10B981',
  accentLight: 'rgba(16,185,129,0.15)',

  destructive: '#EF4444',
  white: '#FFFFFF',

  // Ember tier palette (dark-mode tuned)
  spark:   { fg: '#60A5FA', bg: 'rgba(96,165,250,0.14)'   },
  ember:   { fg: '#FBBF24', bg: 'rgba(251,191,36,0.14)'   },
  flame:   { fg: '#FB923C', bg: 'rgba(251,146,60,0.14)'   },
  inferno: { fg: '#F87171', bg: 'rgba(248,113,113,0.14)'  },
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  blob: 40,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

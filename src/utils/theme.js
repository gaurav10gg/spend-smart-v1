// theme.js
// SpendSmart design system — black + neon + glass + minimal
// Every screen imports from here. Never hardcode colors anywhere else.

export const colors = {
  // Base
  black:        '#000000',
  background:   '#080808',
  surface:      '#0f0f0f',

  // Glass surfaces
  glass:        'rgba(255,255,255,0.04)',
  glassBorder:  'rgba(255,255,255,0.08)',
  glassHover:   'rgba(255,255,255,0.07)',

  // Neon accents
  neonGreen:    '#00ff88',
  neonBlue:     '#00d4ff',
  neonPurple:   '#b44fff',
  neonRed:      '#ff6b6b',
  neonAmber:    '#ffb347',

  // Text
  textPrimary:  '#e5e5e5',
  textSecondary:'#888888',
  textMuted:    '#444444',

  // Category colors
  category: {
    'Food & Dining':    '#00ff88',
    'Transport':        '#00d4ff',
    'Shopping':         '#b44fff',
    'Groceries':        '#00ff88',
    'Entertainment':    '#ffb347',
    'Subscriptions':    '#ff6b6b',
    'Medical':          '#00d4ff',
    'Education':        '#b44fff',
    'Utilities & Bills':'#ffb347',
    'Travel':           '#00d4ff',
    'EMI & Finance':    '#ff6b6b',
    'Others':           '#555555',
  },
};

export const glass = {
  card: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.08)',
    borderRadius:     20,
  },
  cardNeon: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(0,255,136,0.2)',
    borderRadius:     20,
  },
  pill: (color) => ({
    backgroundColor: `${color}15`,
    borderWidth:      1,
    borderColor:     `${color}30`,
    borderRadius:     99,
    paddingHorizontal: 8,
    paddingVertical:   3,
  }),
  icon: (color) => ({
    backgroundColor: `${color}12`,
    borderWidth:      1,
    borderColor:     `${color}25`,
    borderRadius:     10,
    width:            36,
    height:           36,
    alignItems:       'center',
    justifyContent:   'center',
  }),
};

export const typography = {
  h1:      { fontSize: 38, fontWeight: '600', color: '#e5e5e5', letterSpacing: -1 },
  h2:      { fontSize: 22, fontWeight: '600', color: '#e5e5e5', letterSpacing: -0.5 },
  h3:      { fontSize: 16, fontWeight: '500', color: '#e5e5e5' },
  body:    { fontSize: 14, fontWeight: '400', color: '#888888' },
  label:   { fontSize: 11, fontWeight: '400', color: '#555555', letterSpacing: 0.8, textTransform: 'uppercase' },
  caption: { fontSize: 11, fontWeight: '400', color: '#444444' },
  amount:  { fontSize: 16, fontWeight: '600', color: '#e5e5e5' },
};

export const spacing = {
  xs:  4,
  sm:  8,
  md:  12,
  lg:  16,
  xl:  20,
  xxl: 28,
};

export const radius = {
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  full: 99,
};
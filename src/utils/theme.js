// theme.js — updated for real device rendering
import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Scale font sizes relative to screen size
const scale = SCREEN_WIDTH / 390;
export function fs(size) {
  return Math.round(PixelRatio.roundToNearestPixel(size * scale));
}

export const SCREEN = { width: SCREEN_WIDTH, height: SCREEN_HEIGHT };

export const colors = {
  black:        '#000000',
  background:   '#080808',
  surface:      '#111111',

  glass:        'rgba(255,255,255,0.06)',
  glassBorder:  'rgba(255,255,255,0.10)',
  glassStrong:  'rgba(255,255,255,0.09)',

  neonGreen:    '#00ff88',
  neonBlue:     '#00d4ff',
  neonPurple:   '#b44fff',
  neonRed:      '#ff5555',
  neonAmber:    '#ffb347',

  textPrimary:  '#f0f0f0',
  textSecondary:'#999999',
  textMuted:    '#555555',

  category: {
    'Food & Dining':    '#00ff88',
    'Transport':        '#00d4ff',
    'Shopping':         '#b44fff',
    'Groceries':        '#00ff88',
    'Entertainment':    '#ffb347',
    'Subscriptions':    '#ff5555',
    'Medical':          '#00d4ff',
    'Education':        '#b44fff',
    'Utilities & Bills':'#ffb347',
    'Travel':           '#00d4ff',
    'EMI & Finance':    '#ff5555',
    'Others':           '#666666',
  },
};

export const spacing = {
  xs:  4,
  sm:  8,
  md:  14,
  lg:  20,
  xl:  24,
  xxl: 32,
};

export const radius = {
  sm:   8,
  md:   12,
  lg:   16,
  xl:   22,
  full: 99,
};
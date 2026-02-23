/**
 * Application color palette.
 * Single source of truth for all colors used throughout the app.
 */
export const Colors = {
  // Primary
  primary: '#E8712A',
  primaryDark: '#C95E1F',
  primaryLight: '#F5A66B',

  // Secondary (Navy)
  secondary: '#1B3A5C',
  secondaryDark: '#0F2640',
  secondaryLight: '#2E5B8A',

  // Neutrals
  white: '#FFFFFF',
  background: '#F7F5F2',
  cardBackground: '#FFFFFF',
  border: '#E8E4E0',
  borderLight: '#F0ECE8',
  divider: '#E8E4E0',

  // Text
  textPrimary: '#1A1A1A',
  textSecondary: '#6B6B6B',
  textMuted: '#9B9B9B',
  textOnPrimary: '#FFFFFF',
  textOnSecondary: '#FFFFFF',

  // Status
  statusDraft: '#6B6B6B',
  statusDraftBackground: '#F0EDED',
  statusOpen: '#2E7D32',
  statusOpenBackground: '#E8F5E9',
  statusInProgress: '#E8712A',
  statusInProgressBackground: '#FFF3E0',
  statusCompleted: '#1565C0',
  statusCompletedBackground: '#E3F2FD',

  // Tags / Badges
  tagOrange: '#E8712A',
  tagOrangeBackground: '#FFF3E0',
  tagGray: '#6B6B6B',
  tagGrayBackground: '#F0EDED',

  // Misc
  success: '#4CAF50',
  error: '#E53935',
  warning: '#FB8C00',
  info: '#1E88E5',
  transparent: 'transparent',
  shadow: '#000000',

  // Progress bar
  progressOrange: '#E8712A',
  progressBlue: '#1B3A5C',
  progressBackground: '#E8E4E0',

  // Tab bar
  tabActive: '#E8712A',
  tabInactive: '#9B9B9B',

  // Input
  inputBorder: '#E8E4E0',
  inputBackground: '#FFFFFF',
  inputPlaceholder: '#B0B0B0',
  inputFocusBorder: '#E8712A',
} as const;

export type ColorKey = keyof typeof Colors;

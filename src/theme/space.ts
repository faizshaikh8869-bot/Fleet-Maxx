import type { ViewStyle } from 'react-native';
import { colors } from './colors';

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  huge: 64,
} as const;

export const radii = {
  xs: 4,
  sm: 5,
  control: 8,
  card: 14,
  pill: 9999,
} as const;

export const sizes = {
  touchTarget: 44,
  controlHeight: 48,
  tabIcon: 44,
  tabIconActive: 48,
  iconTile: 32,
  vehicleIconTile: 36,
  logoTile: 40,
} as const;

export const shadows = {
  card: {} as ViewStyle,
  elevated: {
    shadowColor: colors.foreground,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  } as ViewStyle,
  header: {
    shadowColor: colors.foreground,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  } as ViewStyle,
} as const;

export const motion = {
  fast: 120,
  med: 180,
  slow: 280,
} as const;

export const layout = {
  pageMargin: 16,
  tabBarHeight: 84,
  tabBarContentBottom: 128,
} as const;

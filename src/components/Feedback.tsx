import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, spacing, typographyMobile } from '@/theme';
import { Icon } from './Icon';

export type BannerTone = 'success' | 'error' | 'info';

type StatusBannerProps = {
  message: string;
  tone?: BannerTone;
  visible?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function StatusBanner({ message, tone = 'success', visible = true, style }: StatusBannerProps) {
  if (!visible || !message) return null;
  const palette =
    tone === 'error'
      ? { bg: colors.dangerSubtle, border: colors.dangerBorder, fg: colors.danger, icon: 'error' as const }
      : tone === 'info'
        ? { bg: colors.accentSubtle, border: colors.accent, fg: colors.accent, icon: 'info' as const }
        : { bg: colors.accentSubtle, border: colors.accent, fg: colors.accent, icon: 'check-circle' as const };

  return (
    <View
      accessibilityRole="alert"
      style={[styles.banner, { backgroundColor: palette.bg, borderColor: palette.border }, style]}
    >
      <Icon name={palette.icon} size={20} color={palette.fg} />
      <Text style={[typographyMobile.caption, styles.bannerText, { color: palette.fg }]}>{message}</Text>
    </View>
  );
}

type ToastProps = {
  message: string;
  visible?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Toast({ message, visible = true, style }: ToastProps) {
  if (!visible || !message) return null;
  return (
    <View accessibilityRole="alert" style={[styles.toast, style]}>
      <Text style={[typographyMobile.bodyMd, styles.toastText]} numberOfLines={2}>
        {message}
      </Text>
      <Icon name="check-circle" size={20} color={colors.background} />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderRadius: radii.card,
  },
  bannerText: {
    flex: 1,
    fontWeight: '600',
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.control,
    backgroundColor: colors.foreground,
  },
  toastText: {
    flex: 1,
    color: colors.background,
  },
});

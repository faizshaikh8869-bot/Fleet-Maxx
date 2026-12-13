import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, spacing, typographyMobile } from '@/theme';

export type StatusTone = 'pending' | 'paid' | 'waiting' | 'late' | 'neutral' | 'ok' | 'info';

const dotColors: Record<StatusTone, string | null> = {
  pending: colors.warningDot,
  paid: colors.success,
  waiting: null,
  late: colors.danger,
  neutral: colors.borderStrong,
  ok: colors.success,
  info: colors.accent,
};

type StatusDotProps = {
  tone: StatusTone;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function StatusDot({ tone, children, style }: StatusDotProps) {
  const dotColor = dotColors[tone];
  return (
    <View style={[styles.row, style]}>
      <View
        style={[
          styles.dot,
          dotColor ? { backgroundColor: dotColor } : styles.dotWaiting,
        ]}
      />
      <Text
        style={[
          typographyMobile.caption,
          tone === 'late' ? styles.lateText : styles.mutedText,
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm - 2,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 9999,
  },
  dotWaiting: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.mutedForeground,
  },
  mutedText: {
    color: colors.mutedForeground,
  },
  lateText: {
    color: colors.danger,
  },
});

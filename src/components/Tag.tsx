import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, spacing, typographyMobile } from '@/theme';

export type TagTone = 'neutral' | 'accent' | 'danger' | 'warning' | 'sky' | 'success';

const tones: Record<TagTone, { bg: string; fg: string }> = {
  neutral: { bg: colors.muted2, fg: colors.mutedForeground },
  accent: { bg: colors.accentSubtle, fg: colors.accent },
  danger: { bg: colors.dangerSubtle, fg: colors.danger },
  warning: { bg: colors.warningSubtle, fg: colors.warning },
  sky: { bg: colors.skySubtle, fg: colors.sky },
  success: { bg: colors.successSubtle, fg: colors.success },
};

type TagProps = {
  tone?: TagTone;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function Tag({ tone = 'neutral', children, style }: TagProps) {
  const palette = tones[tone];
  return (
    <View style={[styles.tag, { backgroundColor: palette.bg }, style]}>
      <Text style={[typographyMobile.labelSm, styles.text, { color: palette.fg }]} numberOfLines={1}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    minHeight: 22,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
  },
});

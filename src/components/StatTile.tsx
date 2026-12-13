import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, sizes, spacing, tabular, typographyMobile } from '@/theme';
import { Icon, type IconName } from './Icon';

export type StatTone = 'neutral' | 'accent' | 'warning' | 'danger' | 'sky' | 'success';

const toneStyles: Record<StatTone, { tileBg: string; icon: string; value: string }> = {
  neutral: { tileBg: colors.muted, icon: colors.mutedForeground, value: colors.foreground },
  accent: { tileBg: colors.accentSubtle, icon: colors.accent, value: colors.accent },
  warning: { tileBg: colors.warningSubtle, icon: colors.warning, value: colors.warning },
  danger: { tileBg: colors.dangerSubtle, icon: colors.danger, value: colors.danger },
  sky: { tileBg: colors.skySubtle, icon: colors.sky, value: colors.sky },
  success: { tileBg: colors.successSubtle, icon: colors.success, value: colors.success },
};

type StatTileProps = {
  icon: IconName;
  value: string;
  label: string;
  tone?: StatTone;
  style?: StyleProp<ViewStyle>;
};

export function StatTile({ icon, value, label, tone = 'neutral', style }: StatTileProps) {
  const palette = toneStyles[tone];
  const boxBg =
    tone === 'accent'
      ? colors.accentSubtle
      : tone === 'warning'
        ? colors.warningSubtle
        : tone === 'danger'
          ? colors.dangerSubtle
          : colors.muted;
  return (
    <View style={[styles.tile, { backgroundColor: boxBg }, style]} accessibilityLabel={`${label}: ${value}`}>
      <View style={[styles.iconCircle, { backgroundColor: palette.tileBg }]}>
        <Icon name={icon} size={18} color={palette.icon} />
      </View>
      <View style={styles.texts}>
        <Text style={[typographyMobile.headingMd, tabular, { color: palette.value }]} numberOfLines={1}>
          {value}
        </Text>
        <Text style={[typographyMobile.labelSm, styles.label]} numberOfLines={2}>
          {label}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    borderRadius: radii.control,
    padding: spacing.sm,
    gap: spacing.sm,
    justifyContent: 'space-between',
  },
  iconCircle: {
    width: sizes.iconTile,
    height: sizes.iconTile,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    gap: spacing.xxs,
  },
  label: {
    color: colors.mutedForeground,
    fontWeight: '600',
  },
});

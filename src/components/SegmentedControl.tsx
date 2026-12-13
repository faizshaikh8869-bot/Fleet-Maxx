import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, sizes, spacing, typographyMobile } from '@/theme';

export type SegmentedOption<T extends string> = { id: T; label: string };

type SegmentedControlProps<T extends string> = {
  value: T;
  onChange: (next: T) => void;
  options: readonly SegmentedOption<T>[];
  label: string;
  variant?: 'ledger' | 'pill';
  style?: StyleProp<ViewStyle>;
};

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  label,
  variant = 'ledger',
  style,
}: SegmentedControlProps<T>) {
  const isPill = variant === 'pill';
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      style={[styles.track, isPill ? styles.trackPill : styles.trackLedger, style]}
    >
      {options.map((option) => {
        const selected = value === option.id;
        return (
          <Pressable
            key={option.id}
            onPress={() => onChange(option.id)}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ selected, checked: selected }}
            style={({ pressed }) => [
              styles.segment,
              isPill ? styles.segmentPill : styles.segmentLedger,
              selected && (isPill ? styles.segmentPillSelected : styles.segmentLedgerSelected),
              pressed && styles.segmentPressed,
            ]}
          >
            <Text
              style={[
                typographyMobile.caption,
                styles.text,
                selected
                  ? isPill
                    ? styles.textPillSelected
                    : styles.textForeground
                  : styles.textMuted,
              ]}
              numberOfLines={1}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
  },
  trackLedger: {
    gap: spacing.xxs,
    padding: spacing.xxs,
    borderRadius: radii.control,
    backgroundColor: colors.muted2,
  },
  trackPill: {
    gap: spacing.xs,
    padding: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: colors.muted2,
  },
  segment: {
    flex: 1,
    minHeight: sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  segmentLedger: {
    borderRadius: radii.control,
  },
  segmentLedgerSelected: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  segmentPill: {
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  segmentPillSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  segmentPressed: {
    opacity: 0.75,
  },
  text: {
    fontWeight: '600',
  },
  textMuted: {
    color: colors.mutedForeground,
  },
  textForeground: {
    color: colors.foreground,
  },
  textPillSelected: {
    color: colors.accentForeground,
  },
});

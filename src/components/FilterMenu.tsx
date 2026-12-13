import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, shadows, sizes, spacing, typographyMobile } from '@/theme';

export type FilterOption<T extends string> = { id: T; label: string };

type FilterMenuProps<T extends string> = {
  options: readonly FilterOption<T>[];
  value: T;
  onSelect: (id: T) => void;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
};

export function FilterMenu<T extends string>({
  options,
  value,
  onSelect,
  accessibilityLabel,
  style,
}: FilterMenuProps<T>) {
  return (
    <View style={[styles.menu, style]} accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel}>
      {options.map((option) => {
        const selected = value === option.id;
        return (
          <Pressable
            key={option.id}
            onPress={() => onSelect(option.id)}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ selected, checked: selected }}
            style={({ pressed }) => [
              styles.option,
              selected && styles.optionSelected,
              pressed && styles.optionPressed,
            ]}
          >
            <Text
              style={[
                typographyMobile.caption,
                styles.optionText,
                selected ? styles.optionTextSelected : styles.optionTextPlain,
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
  menu: {
    width: 180,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.xs,
    gap: spacing.xs,
    ...shadows.elevated,
  },
  option: {
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.control,
    justifyContent: 'center',
  },
  optionSelected: {
    backgroundColor: colors.accentSubtle,
  },
  optionPressed: {
    opacity: 0.75,
  },
  optionText: {
    fontWeight: '600',
  },
  optionTextPlain: {
    color: colors.foreground,
  },
  optionTextSelected: {
    color: colors.accent,
  },
});

import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, sizes, spacing, typographyMobile } from '@/theme';

type ChipProps = {
  label: string;
  pressed: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export function Chip({ label, pressed, onPress, style, accessibilityLabel }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected: pressed }}
      style={({ pressed: isPressed }) => [
        styles.base,
        pressed ? styles.pressed : styles.unpressed,
        isPressed && styles.interacting,
        style,
      ]}
    >
      <Text
        style={[
          typographyMobile.caption,
          styles.text,
          pressed ? styles.textPressed : styles.textUnpressed,
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unpressed: {
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pressed: {
    borderColor: colors.foreground,
    backgroundColor: colors.foreground,
  },
  interacting: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  text: {
    fontWeight: '600',
  },
  textUnpressed: {
    color: colors.mutedForeground,
  },
  textPressed: {
    color: colors.background,
  },
});

import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { colors, radii, sizes, spacing, typographyMobile } from '@/theme';
import { Icon, type IconName } from './Icon';

export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
export type ButtonSize = 'default' | 'sm';

type ButtonProps = {
  label: string;
  onPress?: PressableProps['onPress'];
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  done?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
};

const variantStyles: Record<ButtonVariant, { container: ViewStyle; text: TextStyle & { color: string } }> = {
  default: {
    container: { backgroundColor: colors.accent, borderColor: colors.accent },
    text: { color: colors.accentForeground },
  },
  destructive: {
    container: { backgroundColor: colors.danger, borderColor: colors.danger },
    text: { color: colors.accentForeground },
  },
  outline: {
    container: { backgroundColor: colors.surface, borderColor: colors.input },
    text: { color: colors.foreground },
  },
  secondary: {
    container: { backgroundColor: colors.muted, borderColor: colors.muted },
    text: { color: colors.foreground },
  },
  ghost: {
    container: { backgroundColor: 'transparent', borderColor: 'transparent' },
    text: { color: colors.mutedForeground },
  },
  link: {
    container: { backgroundColor: 'transparent', borderColor: 'transparent' },
    text: { color: colors.accent, textDecorationLine: 'underline' },
  },
};

export function Button({
  label,
  onPress,
  variant = 'default',
  size = 'default',
  icon,
  iconPosition = 'right',
  loading = false,
  done = false,
  disabled = false,
  fullWidth = false,
  style,
  textStyle,
  accessibilityLabel,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const v = variantStyles[variant];
  const iconColor = done ? colors.accentForeground : v.text.color;

  const leading = done ? (
    <Icon name="check" size={18} color={iconColor} />
  ) : icon && iconPosition === 'left' ? (
    <Icon name={icon} size={18} color={iconColor} />
  ) : null;

  const trailing = icon && iconPosition === 'right' && !done ? (
    <Icon name={icon} size={18} color={iconColor} />
  ) : null;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      hitSlop={size === 'sm' ? 4 : 0}
      style={({ pressed }) => [
        styles.base,
        size === 'sm' ? styles.sm : styles.defaultSize,
        fullWidth && styles.fullWidth,
        v.container,
        done && styles.done,
        variant === 'link' && styles.linkBase,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={iconColor} />
      ) : (
        leading
      )}
      <Text
        style={[
          typographyMobile.bodyStrong,
          size === 'sm' && styles.smText,
          v.text,
          done && { color: colors.accentForeground },
          textStyle,
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
      {!loading && trailing}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radii.control,
  },
  defaultSize: {
    minHeight: sizes.controlHeight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  sm: {
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  smText: {
    fontSize: 13,
    lineHeight: 17,
  },
  fullWidth: {
    width: '100%',
  },
  linkBase: {
    paddingHorizontal: spacing.xs,
    borderWidth: 0,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.92,
  },
  disabled: {
    opacity: 0.45,
  },
  done: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
});

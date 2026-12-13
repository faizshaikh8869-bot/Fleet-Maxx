import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors, fonts, radii, sizes, spacing, typographyMobile } from '@/theme';
import { Icon, type IconName } from './Icon';

type TextFieldProps = {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  leadingIcon?: IconName;
  password?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  textContentType?: 'none' | 'username' | 'password' | 'name' | 'telephoneNumber' | 'emailAddress';
  error?: string;
  mono?: boolean;
  returnKeyType?: 'done' | 'next' | 'go' | 'search' | 'send';
  onSubmitEditing?: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  leadingIcon,
  password = false,
  keyboardType,
  autoCapitalize = 'none',
  autoCorrect = false,
  textContentType,
  error,
  mono = false,
  returnKeyType = 'done',
  onSubmitEditing,
  accessibilityLabel,
  style,
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const secure = password && !visible;

  return (
    <View style={[styles.wrap, style]}>
      {!!label && (
        <Text style={[typographyMobile.caption, styles.label]} accessibilityRole="header">
          {label}
        </Text>
      )}
      <View
        style={[
          styles.box,
          focused && styles.boxFocused,
          !!error && styles.boxError,
          leadingIcon && styles.boxLeading,
          password && styles.boxTrailing,
        ]}
      >
        {!!leadingIcon && (
          <View style={styles.leading}>
            <Icon name={leadingIcon} size={20} color={colors.mutedForeground} />
          </View>
        )}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          textContentType={textContentType}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
          style={[
            styles.input,
            mono && styles.inputMono,
            leadingIcon && styles.inputLeading,
            password && styles.inputTrailing,
          ]}
        />
        {password && (
          <Pressable
            onPress={() => setVisible((v) => !v)}
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Hide password' : 'Show password'}
            accessibilityState={{ selected: visible }}
            style={({ pressed }) => [styles.toggle, pressed && styles.togglePressed]}
            hitSlop={4}
          >
            <Icon name={visible ? 'visibility-off' : 'visibility'} size={20} color={colors.mutedForeground} />
          </Pressable>
        )}
      </View>
      {!!error && (
        <Text style={[typographyMobile.caption, styles.error]} accessibilityRole="alert">
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xs,
  },
  label: {
    color: colors.foreground,
    fontWeight: '600',
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: sizes.controlHeight,
    borderWidth: 1,
    borderColor: colors.input,
    borderRadius: radii.control,
    backgroundColor: colors.surface,
  },
  boxFocused: {
    borderColor: colors.accent,
  },
  boxError: {
    borderColor: colors.danger,
  },
  boxLeading: {
    paddingLeft: spacing.sm,
  },
  boxTrailing: {
    paddingRight: spacing.xs,
  },
  leading: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    minHeight: sizes.controlHeight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.foreground,
    ...typographyMobile.bodyMd,
  },
  inputMono: {
    fontFamily: fonts.mono,
  },
  inputLeading: {
    paddingLeft: spacing.xs,
  },
  inputTrailing: {
    paddingRight: spacing.xs,
  },
  toggle: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.control,
  },
  togglePressed: {
    opacity: 0.6,
  },
  error: {
    color: colors.danger,
  },
});

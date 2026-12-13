import { Pressable, StyleSheet, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, shadows, sizes, spacing, typographyMobile } from '@/theme';
import { Icon } from './Icon';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
};

export function SearchBar({ value, onChangeText, placeholder, accessibilityLabel, style }: SearchBarProps) {
  return (
    <View style={[styles.box, style]}>
      <View style={styles.iconWrap}>
        <Icon name="search" size={20} color={colors.accent} />
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel={accessibilityLabel}
        style={styles.input}
      />
      {!!value && (
        <Pressable
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          style={({ pressed }) => [styles.clear, pressed && styles.clearPressed]}
          hitSlop={4}
        >
          <Icon name="close" size={18} color={colors.mutedForeground} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    ...shadows.header,
  },
  iconWrap: {
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    minHeight: sizes.touchTarget,
    paddingVertical: spacing.sm,
    paddingRight: spacing.sm,
    color: colors.foreground,
    ...typographyMobile.bodyMd,
  },
  clear: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
  },
  clearPressed: {
    opacity: 0.6,
    backgroundColor: colors.muted,
  },
});

import { StyleSheet, Switch, Text, View } from 'react-native';
import { colors, radii, sizes, spacing, typographyMobile } from '@/theme';
import { Icon, type IconName } from './Icon';

type SettingSwitchRowProps = {
  icon: IconName;
  iconBackground: string;
  iconColor: string;
  title: string;
  subtitle: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  divider?: boolean;
};

export function SettingSwitchRow({
  icon,
  iconBackground,
  iconColor,
  title,
  subtitle,
  value,
  onValueChange,
  divider = false,
}: SettingSwitchRowProps) {
  return (
    <View style={[styles.row, divider && styles.rowDivider]}>
      <View style={[styles.tile, { backgroundColor: iconBackground }]}>
        <Icon name={icon} size={18} color={iconColor} />
      </View>
      <View style={styles.texts}>
        <Text style={[typographyMobile.bodyStrong, styles.title]}>{title}</Text>
        <Text style={[typographyMobile.caption, styles.subtitle]}>{subtitle}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        accessibilityRole="switch"
        accessibilityLabel={title}
        accessibilityState={{ checked: value }}
        trackColor={{ false: colors.border, true: colors.accent }}
        thumbColor={colors.surface}
        ios_backgroundColor={colors.border}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 56,
    paddingVertical: spacing.sm,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft,
  },
  tile: {
    width: sizes.iconTile,
    height: sizes.iconTile,
    borderRadius: radii.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    flex: 1,
    gap: spacing.xxs,
  },
  title: {
    color: colors.foreground,
  },
  subtitle: {
    color: colors.mutedForeground,
  },
});

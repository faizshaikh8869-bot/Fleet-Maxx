import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, sizes, spacing, tabular, typographyMobile } from '@/theme';
import { Icon, type IconName } from './Icon';

type VehicleCardHeaderProps = {
  reg: string;
  model: string;
  icon: IconName;
  right?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function VehicleCardHeader({ reg, model, icon, right, style }: VehicleCardHeaderProps) {
  return (
    <View style={[styles.row, style]}>
      <View style={styles.identity}>
        <View style={styles.tile}>
          <Icon name={icon} size={20} color={colors.accent} />
        </View>
        <View style={styles.texts}>
          <Text style={[typographyMobile.bodyStrong, tabular, styles.reg]} numberOfLines={1}>
            {reg}
          </Text>
          <Text style={[typographyMobile.labelSm, styles.model]} numberOfLines={1}>
            {model}
          </Text>
        </View>
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  tile: {
    width: sizes.vehicleIconTile,
    height: sizes.vehicleIconTile,
    borderRadius: radii.control,
    backgroundColor: colors.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    gap: spacing.xxs,
  },
  reg: {
    color: colors.foreground,
  },
  model: {
    color: colors.mutedForeground,
    fontWeight: '600',
  },
});

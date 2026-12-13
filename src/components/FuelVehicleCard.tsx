import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, tabular, typographyMobile } from '@/theme';
import { formatNumber, type Vehicle } from '@/data/vehicles';
import { Tag, type TagTone } from './Tag';
import { VehicleCardHeader } from './VehicleCardHeader';

type FuelVehicleCardProps = {
  vehicle: Vehicle;
  onPress: (vehicle: Vehicle) => void;
};

const statusTone: Record<Vehicle['fuelStatus'], TagTone> = {
  Normal: 'accent',
  'Low Fuel': 'warning',
  'Theft Alert': 'danger',
};

export function FuelVehicleCard({ vehicle, onPress }: FuelVehicleCardProps) {
  return (
    <Pressable
      onPress={() => onPress(vehicle)}
      accessibilityRole="button"
      accessibilityLabel={`${vehicle.reg}, ${vehicle.model}, ${vehicle.fuelStatus}. View fuel details`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <VehicleCardHeader
        reg={vehicle.reg}
        model={vehicle.model}
        icon="local-gas-station"
        right={<Tag tone={statusTone[vehicle.fuelStatus]}>{vehicle.fuelStatus}</Tag>}
      />
      <View style={styles.stats}>
        <StatBox label="Total Diesel" value={`${formatNumber(vehicle.capacityL)} L`} />
        <StatBox
          label="Total Filled"
          value={`${formatNumber(vehicle.filledL)} L`}
          filled
          warning={vehicle.fuelStatus === 'Low Fuel'}
        />
        <StatBox
          label="Total Theft"
          value={`${formatNumber(vehicle.theftL)} L`}
          danger={vehicle.theftL > 0}
        />
      </View>
    </Pressable>
  );
}

function StatBox({
  label,
  value,
  filled = false,
  warning = false,
  danger = false,
}: {
  label: string;
  value: string;
  filled?: boolean;
  warning?: boolean;
  danger?: boolean;
}) {
  const bg = danger ? colors.dangerSubtle : filled ? colors.accentSubtle : colors.muted;
  const fg = danger ? colors.danger : warning ? colors.warning : filled ? colors.accent : colors.foreground;
  return (
    <View style={[styles.box, { backgroundColor: bg }]} accessibilityLabel={`${label}: ${value}`}>
      <Text style={[typographyMobile.labelSm, { color: danger ? colors.danger : colors.mutedForeground }]} numberOfLines={1}>
        {label}
      </Text>
      <Text style={[typographyMobile.bodyStrong, tabular, { color: fg }]} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  cardPressed: {
    borderColor: colors.accent,
    transform: [{ scale: 0.99 }],
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingTop: spacing.xs,
  },
  box: {
    flex: 1,
    borderRadius: radii.control,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xxs,
    minHeight: 56,
  },
});

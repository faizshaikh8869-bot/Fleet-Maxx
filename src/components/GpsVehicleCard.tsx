import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typographyMobile } from '@/theme';
import type { Vehicle } from '@/data/vehicles';
import { Card } from './Card';
import { Icon, type IconName } from './Icon';
import { RouteSummary } from './RouteSummary';
import { Tag, type TagTone } from './Tag';
import { VehicleCardHeader } from './VehicleCardHeader';

type GpsVehicleCardProps = {
  vehicle: Vehicle;
  onLocation: (vehicle: Vehicle) => void;
  onFuel: (vehicle: Vehicle) => void;
  onTrace: (vehicle: Vehicle) => void;
};

const statusTone: Record<Vehicle['gpsStatus'], TagTone> = {
  Moving: 'accent',
  Idle: 'warning',
  Stopped: 'danger',
};

export function GpsVehicleCard({ vehicle, onLocation, onFuel, onTrace }: GpsVehicleCardProps) {
  return (
    <Card style={styles.card}>
      <VehicleCardHeader
        reg={vehicle.reg}
        model={vehicle.model}
        icon="local-shipping"
        right={<Tag tone={statusTone[vehicle.gpsStatus]}>{vehicle.gpsStatus}</Tag>}
      />
      <RouteSummary vehicle={vehicle} variant="compact" />
      <View style={styles.actions}>
        <ActionButton
          label="Current Location"
          icon="my-location"
          highlighted
          onPress={() => onLocation(vehicle)}
          accessibilityLabel={`Current location for ${vehicle.reg}`}
        />
        <ActionButton
          label="Fuel"
          icon="local-gas-station"
          onPress={() => onFuel(vehicle)}
          accessibilityLabel={`Fuel details for ${vehicle.reg}`}
        />
        <ActionButton
          label="Trace"
          icon="route"
          onPress={() => onTrace(vehicle)}
          accessibilityLabel={`Trace route for ${vehicle.reg}`}
        />
      </View>
    </Card>
  );
}

function ActionButton({
  label,
  icon,
  onPress,
  highlighted = false,
  accessibilityLabel,
}: {
  label: string;
  icon: IconName;
  onPress: () => void;
  highlighted?: boolean;
  accessibilityLabel: string;
}) {
  const fg = highlighted ? colors.accent : colors.foreground;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.action,
        highlighted ? styles.actionHighlighted : styles.actionPlain,
        pressed && styles.actionPressed,
      ]}
    >
      <Icon name={icon} size={20} color={fg} />
      <Text style={[typographyMobile.labelSm, { color: fg }]} numberOfLines={2}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  action: {
    flex: 1,
    minHeight: 64,
    borderRadius: radii.control,
    borderWidth: 1,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  actionPlain: {
    backgroundColor: colors.muted,
    borderColor: colors.border,
  },
  actionHighlighted: {
    backgroundColor: colors.accentSubtle,
    borderColor: colors.accent,
  },
  actionPressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
});

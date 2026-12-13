import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, spacing, tabular, typographyMobile } from '@/theme';
import { distanceLabel, routeProgress, type Vehicle } from '@/data/vehicles';

type RouteSummaryProps = {
  vehicle: Vehicle;
  variant?: 'compact' | 'detail';
  style?: StyleProp<ViewStyle>;
};

export function RouteSummary({ vehicle, variant = 'compact', style }: RouteSummaryProps) {
  if (variant === 'compact') {
    return (
      <View style={[styles.compact, style]} accessibilityLabel={`Route from ${vehicle.start} to ${vehicle.dest}, currently at ${vehicle.current}`}>
        <RouteCol label="Start" value={vehicle.start} align="left" />
        <RouteCol label="Current" value={vehicle.current} align="center" accent />
        <RouteCol label="Destination" value={vehicle.dest} align="right" />
      </View>
    );
  }

  const progress = routeProgress(vehicle);
  return (
    <View style={[styles.detail, style]}>
      <View style={styles.row}>
        <RouteCol label="Start" value={vehicle.start} align="left" large />
        <RouteCol label="Current" value={vehicle.current} align="center" accent large />
        <RouteCol label="Destination" value={vehicle.dest} align="right" large />
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
        <View style={[styles.dot, { left: `${progress * 100}%` }]} />
      </View>
      <View style={styles.distanceRow}>
        <Text style={[typographyMobile.caption, styles.muted]}>Total Distance Traveled</Text>
        <Text style={[typographyMobile.caption, tabular, styles.distanceValue]}>{distanceLabel(vehicle)}</Text>
      </View>
    </View>
  );
}

function RouteCol({
  label,
  value,
  align,
  accent = false,
  large = false,
}: {
  label: string;
  value: string;
  align: 'left' | 'center' | 'right';
  accent?: boolean;
  large?: boolean;
}) {
  return (
    <View style={[styles.col, align === 'center' && styles.colCenter, align === 'right' && styles.colRight]}>
      <Text style={[typographyMobile.labelSm, accent ? styles.accent : styles.muted]}>{label}</Text>
      <Text
        style={[
          large ? typographyMobile.bodyStrong : typographyMobile.caption,
          styles.colValue,
          accent ? styles.accent : styles.valueColor,
          large && styles.colValueLarge,
        ]}
        numberOfLines={1}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  compact: {
    flexDirection: 'row',
    gap: spacing.xs,
    backgroundColor: colors.muted,
    borderRadius: 8,
    padding: spacing.sm,
  },
  detail: {
    gap: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  col: {
    flex: 1,
    gap: spacing.xxs,
  },
  colCenter: {
    alignItems: 'center',
  },
  colRight: {
    alignItems: 'flex-end',
  },
  colValue: {
    fontWeight: '600',
  },
  colValueLarge: {
    fontSize: 15,
  },
  valueColor: {
    color: colors.foreground,
  },
  accent: {
    color: colors.accent,
  },
  muted: {
    color: colors.mutedForeground,
  },
  track: {
    height: 8,
    borderRadius: 9999,
    backgroundColor: colors.muted2,
    justifyContent: 'center',
  },
  fill: {
    height: '100%',
    borderRadius: 9999,
    backgroundColor: colors.accent,
  },
  dot: {
    position: 'absolute',
    marginLeft: -6,
    width: 12,
    height: 12,
    borderRadius: 9999,
    backgroundColor: colors.accent,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  distanceValue: {
    color: colors.foreground,
    fontWeight: '600',
  },
});

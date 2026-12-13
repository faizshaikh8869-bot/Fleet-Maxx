import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, spacing, typographyMobile, monoSm } from '@/theme';
import { fuelPercent, theftPercentVisual, type Vehicle } from '@/data/vehicles';

type FuelGaugeProps = {
  vehicle: Vehicle;
  style?: StyleProp<ViewStyle>;
};

export function FuelGauge({ vehicle, style }: FuelGaugeProps) {
  const filledPct = fuelPercent(vehicle);
  const theftPct = theftPercentVisual(vehicle);
  const pointPct = Math.min(Math.max(filledPct, 4), 96);

  return (
    <View style={[styles.wrap, style]}>
      <View style={styles.gaugeRow}>
        <View style={styles.ticks}>
          <Text style={[monoSm, styles.tick]}>100%</Text>
          <Text style={[monoSm, styles.tick]}>50%</Text>
          <Text style={[monoSm, styles.tick]}>0%</Text>
        </View>
        <View style={styles.tube}>
          <View style={[styles.theftBar, { height: `${theftPct}%` }]} />
          <View style={[styles.filledBar, { height: `${filledPct}%` }]} />
        </View>
        <View style={styles.pointCol}>
          <View style={[styles.point, { bottom: `${pointPct}%` }]}>
            <View style={styles.pointDot} />
          </View>
        </View>
      </View>
      <View style={styles.legend}>
        <LegendItem dotStyle={styles.legendTotal} label="Total Tank" />
        <LegendItem dotStyle={styles.legendInstalled} label="Installed" />
        <LegendItem dotStyle={styles.legendTheft} label="Theft" />
      </View>
    </View>
  );
}

function LegendItem({ dotStyle, label }: { dotStyle: ViewStyle; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, dotStyle]} />
      <Text style={[typographyMobile.labelSm, styles.legendText]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.lg,
  },
  gaugeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.sm,
  },
  ticks: {
    height: 192,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  tick: {
    color: colors.mutedForeground,
  },
  tube: {
    width: 80,
    height: 192,
    borderRadius: radii.card,
    borderWidth: 2,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    flexDirection: 'column',
    justifyContent: 'flex-end',
  },
  theftBar: {
    width: '100%',
    backgroundColor: colors.danger,
  },
  filledBar: {
    width: '100%',
    backgroundColor: colors.warningDot,
  },
  pointCol: {
    width: 24,
    height: 192,
    position: 'relative',
  },
  point: {
    position: 'absolute',
    left: 0,
    marginBottom: -10,
    width: 20,
    height: 20,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.warningDot,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointDot: {
    width: 8,
    height: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.warningDot,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm - 2,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: radii.pill,
  },
  legendTotal: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  legendInstalled: {
    backgroundColor: colors.warningDot,
  },
  legendTheft: {
    backgroundColor: colors.danger,
  },
  legendText: {
    color: colors.mutedForeground,
    fontWeight: '600',
  },
});

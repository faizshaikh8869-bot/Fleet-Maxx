import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { colors, layout, radii, sizes, spacing, tabular, typographyMobile, monoSm } from '@/theme';
import { fetchVehicles } from '@/services/api';
import { distanceLabel, formatNumber, fuelPercent, type FuelStatus, type Vehicle } from '@/data/vehicles';
import type { MainTabParamList } from '@/navigation/types';
import { BrandHeader } from '@/components/BrandHeader';
import { Card } from '@/components/Card';
import { FilterMenu } from '@/components/FilterMenu';
import { FuelGauge } from '@/components/FuelGauge';
import { FuelVehicleCard } from '@/components/FuelVehicleCard';
import { Icon } from '@/components/Icon';
import { RouteSummary } from '@/components/RouteSummary';
import { Screen } from '@/components/Screen';
import { SearchBar } from '@/components/SearchBar';
import { SegmentedControl } from '@/components/SegmentedControl';
import { EmptyState, ErrorState, LoadingState } from '@/components/States';
import { Tag } from '@/components/Tag';

type FuelScreenProps = BottomTabScreenProps<MainTabParamList, 'Fuel'>;

type FuelFilter = 'all' | FuelStatus;
type DetailTab = 'tank' | 'analytics' | 'history';

const filterOptions: { id: FuelFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Normal', label: 'Normal' },
  { id: 'Low Fuel', label: 'Low Fuel' },
  { id: 'Theft Alert', label: 'Theft Alert' },
];

export function FuelScreen({ route, navigation }: FuelScreenProps) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FuelFilter>('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Vehicle | null>(null);
  const [detailTab, setDetailTab] = useState<DetailTab>('tank');

  const loadVehicles = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchVehicles();
      setVehicles(data);
    } catch {
      setError('Could not load fuel data. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    fetchVehicles()
      .then((data) => {
        if (!cancelled) {
          setVehicles(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Could not load fuel data. Check your connection and try again.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const [paramSyncId, setParamSyncId] = useState<string | undefined>(undefined);
  const paramVehicleId = route.params?.vehicleId;
  const paramVehicle = paramVehicleId ? vehicles.find((v) => v.id === paramVehicleId) : undefined;
  if (!paramVehicleId && paramSyncId !== undefined) {
    setParamSyncId(undefined);
  } else if (paramVehicle && paramSyncId !== paramVehicle.id) {
    setParamSyncId(paramVehicle.id);
    setSelected(paramVehicle);
    setDetailTab('tank');
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vehicles.filter((v) => {
      const matchesQuery =
        !q || `${v.reg} ${v.model} ${v.start} ${v.current} ${v.dest}`.toLowerCase().includes(q);
      const matchesFilter = filter === 'all' || v.fuelStatus === filter;
      return matchesQuery && matchesFilter;
    });
  }, [vehicles, query, filter]);

  const openDetail = (vehicle: Vehicle) => {
    setSelected(vehicle);
    setDetailTab('tank');
  };

  if (selected) {
    return (
      <Screen scroll>
        <View style={styles.detailHeader}>
          <Pressable
            onPress={() => {
              setSelected(null);
              navigation.setParams({ vehicleId: undefined });
            }}
            accessibilityRole="button"
            accessibilityLabel="Back to Fuel Sensor vehicle list"
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          >
            <Icon name="arrow-back" size={20} color={colors.foreground} />
          </Pressable>
          <View style={styles.detailTexts}>
            <Text style={[typographyMobile.headingLg, tabular, styles.title]} numberOfLines={1}>
              {selected.reg}
            </Text>
            <Text style={[typographyMobile.caption, styles.muted]} numberOfLines={1}>
              {selected.model}
            </Text>
          </View>
        </View>

        <Card>
          <RouteSummary vehicle={selected} variant="detail" />
        </Card>

        <SegmentedControl<DetailTab>
          label="Truck fuel views"
          variant="pill"
          value={detailTab}
          onChange={setDetailTab}
          options={[
            { id: 'tank', label: 'Fuel Tank' },
            { id: 'analytics', label: 'Analytics' },
            { id: 'history', label: 'History' },
          ]}
        />

        {detailTab === 'tank' && (
          <Card style={styles.sectionCard}>
            <View style={styles.sectionHeaderRow}>
              <Text style={[typographyMobile.bodyStrong, styles.cardTitle]}>Fuel Tank Tube</Text>
              <Text style={[monoSm, tabular, styles.pct]}>{fuelPercent(selected)}% Full</Text>
            </View>
            <FuelGauge vehicle={selected} />
            <View style={styles.tankStats}>
              <TankStat label="Total Tank" value={`${formatNumber(selected.capacityL)} L`} />
              <TankStat label="Fuel Installed" value={`${formatNumber(selected.filledL)} L`} accent />
              <TankStat label="Fuel Theft" value={`${formatNumber(selected.theftL)} L`} danger={selected.theftL > 0} />
            </View>
            <View style={styles.distanceBox}>
              <View style={styles.distanceLabelWrap}>
                <Icon name="route" size={20} color={colors.accent} />
                <Text style={[typographyMobile.caption, styles.muted]}>Total Distance Traveled</Text>
              </View>
              <Text style={[typographyMobile.bodyStrong, tabular, styles.title]}>{distanceLabel(selected)}</Text>
            </View>
          </Card>
        )}

        {detailTab === 'analytics' && (
          <Card style={styles.sectionCard}>
            <Text style={[typographyMobile.bodyStrong, styles.cardTitle]}>Fuel Analytics</Text>
            <View style={styles.tankStats}>
              <View style={[styles.analyticsBox, styles.boxMuted]}>
                <Text style={[typographyMobile.labelSm, styles.muted]}>Avg Mileage</Text>
                <Text style={[typographyMobile.headingMd, tabular, styles.accentValue]} numberOfLines={1}>
                  {selected.mileageKmL.toFixed(1)} km/L
                </Text>
              </View>
              <View style={[styles.analyticsBox, styles.boxMuted]}>
                <Text style={[typographyMobile.labelSm, styles.muted]}>Daily Burn</Text>
                <Text style={[typographyMobile.headingMd, tabular, styles.title]} numberOfLines={1}>
                  {formatNumber(selected.dailyBurnL)} L
                </Text>
              </View>
            </View>
          </Card>
        )}

        {detailTab === 'history' && (
          <Card style={styles.sectionCard}>
            <Text style={[typographyMobile.bodyStrong, styles.cardTitle]}>Recent Sensor Events</Text>
            <View style={styles.historyRow}>
              <Text style={[typographyMobile.bodyMd, styles.title]}>Refuel at {selected.lastRefuelStation}</Text>
              <Text style={[monoSm, tabular, styles.accentValue]}>+{formatNumber(selected.lastRefuelAmountL)} L</Text>
            </View>
            <View style={[styles.historyRow, styles.historyDivider]}>
              <Text style={[typographyMobile.bodyMd, styles.title]}>Sensor Calibration Sync</Text>
              <Text style={[typographyMobile.labelSm, styles.muted]}>{selected.calibratedAt}</Text>
            </View>
          </Card>
        )}
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.headerWrap}>
        <BrandHeader />
        <View style={styles.titleRow}>
          <View style={styles.titleTexts}>
            <Text style={[typographyMobile.headingXl, styles.title]}>Fuel Sensor</Text>
            <Text style={[typographyMobile.bodyMd, styles.muted]}>Live tank levels and theft alerts</Text>
          </View>
          <Tag tone="accent">
            {filtered.length} {filtered.length === 1 ? 'Vehicle' : 'Vehicles'}
          </Tag>
        </View>

        <View style={styles.searchRow}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search vehicle or route..."
            accessibilityLabel="Search Fuel Sensor vehicles"
            style={styles.searchFlex}
          />
          <View style={styles.filterWrap}>
            <Pressable
              onPress={() => setMenuOpen((v) => !v)}
              accessibilityRole="button"
              accessibilityLabel="Filter vehicles by fuel status"
              accessibilityState={{ expanded: menuOpen }}
              style={({ pressed }) => [styles.filterButton, filter !== 'all' && styles.filterButtonActive, pressed && styles.filterButtonPressed]}
            >
              <Icon name="tune" size={18} color={filter !== 'all' ? colors.accent : colors.foreground} />
              <Text style={[typographyMobile.caption, styles.filterText, filter !== 'all' && styles.accentValue]} numberOfLines={1}>
                {filter === 'all' ? 'Filter' : filter}
              </Text>
            </Pressable>
            {menuOpen && (
              <FilterMenu<FuelFilter>
                options={filterOptions}
                value={filter}
                onSelect={(id) => {
                  setFilter(id);
                  setMenuOpen(false);
                }}
                accessibilityLabel="Filter vehicles by fuel status"
                style={styles.menu}
              />
            )}
          </View>
        </View>
      </View>

      {loading ? (
        <LoadingState label="Loading fuel data…" style={styles.stateFill} />
      ) : error ? (
          <ErrorState message={error} onRetry={loadVehicles} style={styles.stateFill} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <FuelVehicleCard vehicle={item} onPress={openDetail} />}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              icon="local-gas-station"
              title="No vehicles found"
              message="Try a different search or choose another fuel filter."
              actionLabel="Clear search & filters"
              onAction={() => {
                setQuery('');
                setFilter('all');
              }}
            />
          }
        />
      )}
    </Screen>
  );
}

function TankStat({
  label,
  value,
  accent = false,
  danger = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
  danger?: boolean;
}) {
  const bg = accent ? colors.accentSubtle : colors.muted;
  const fg = danger ? colors.danger : accent ? colors.accent : colors.foreground;
  return (
    <View style={[styles.tankStat, { backgroundColor: bg }]} accessibilityLabel={`${label}: ${value}`}>
      <Text style={[typographyMobile.labelSm, danger ? styles.dangerText : styles.muted]} numberOfLines={1}>
        {label}
      </Text>
      <Text style={[typographyMobile.bodyStrong, tabular, { color: fg }]} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerWrap: {
    paddingHorizontal: layout.pageMargin,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.md,
    backgroundColor: colors.surface,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  titleTexts: {
    flex: 1,
    gap: spacing.xxs,
  },
  title: {
    color: colors.foreground,
  },
  muted: {
    color: colors.mutedForeground,
  },
  accentValue: {
    color: colors.accent,
    fontWeight: '600',
  },
  dangerText: {
    color: colors.danger,
    fontWeight: '600',
  },
  cardTitle: {
    color: colors.foreground,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  searchFlex: {
    flex: 1,
  },
  filterWrap: {
    position: 'relative',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 52,
    maxWidth: 132,
    paddingHorizontal: spacing.md,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  filterButtonActive: {
    backgroundColor: colors.accentSubtle,
    borderColor: colors.accent,
  },
  filterButtonPressed: {
    transform: [{ scale: 0.97 }],
  },
  filterText: {
    color: colors.foreground,
    fontWeight: '600',
  },
  menu: {
    position: 'absolute',
    right: 0,
    top: 60,
    zIndex: 30,
  },
  listContent: {
    paddingHorizontal: layout.pageMargin,
    paddingBottom: layout.tabBarContentBottom,
    flexGrow: 1,
  },
  separator: {
    height: spacing.lg,
  },
  stateFill: {
    flex: 1,
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  detailTexts: {
    flex: 1,
    gap: spacing.xxs,
  },
  backButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPressed: {
    borderColor: colors.accent,
    transform: [{ scale: 0.95 }],
  },
  sectionCard: {
    gap: spacing.lg,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  pct: {
    color: colors.accent,
    fontWeight: '600',
  },
  tankStats: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'stretch',
  },
  tankStat: {
    flex: 1,
    borderRadius: radii.control,
    padding: spacing.sm,
    gap: spacing.xs,
    justifyContent: 'center',
  },
  analyticsBox: {
    flex: 1,
    borderRadius: radii.control,
    padding: spacing.sm,
    gap: spacing.xs,
  },
  boxMuted: {
    backgroundColor: colors.muted,
  },
  distanceBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    backgroundColor: colors.muted,
    borderRadius: radii.control,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  distanceLabelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  historyDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft,
  },
});

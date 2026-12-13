import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { colors, layout, radii, sizes, spacing, typographyMobile } from '@/theme';
import { fetchVehicles } from '@/services/api';
import type { GpsStatus, Vehicle } from '@/data/vehicles';
import type { MainTabParamList } from '@/navigation/types';
import { BrandHeader } from '@/components/BrandHeader';
import { Chip } from '@/components/Chip';
import { FilterMenu } from '@/components/FilterMenu';
import { GpsVehicleCard } from '@/components/GpsVehicleCard';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { SearchBar } from '@/components/SearchBar';
import { Sheet } from '@/components/Sheet';
import { TraceRangePicker } from '@/components/TraceRangePicker';
import { EmptyState, ErrorState, LoadingState } from '@/components/States';
import { Tag } from '@/components/Tag';

type GpsScreenProps = BottomTabScreenProps<MainTabParamList, 'GPS'>;

type GpsFilter = 'all' | GpsStatus;

const filterOptions: { id: GpsFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Moving', label: 'Moving' },
  { id: 'Idle', label: 'Idle' },
  { id: 'Stopped', label: 'Stopped' },
];

export function GpsScreen({ navigation }: GpsScreenProps) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<GpsFilter>('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [traceVehicle, setTraceVehicle] = useState<Vehicle | null>(null);

  const loadVehicles = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchVehicles();
      setVehicles(data);
    } catch {
      setError('Could not load vehicles. Check your connection and try again.');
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
          setError('Could not load vehicles. Check your connection and try again.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vehicles.filter((v) => {
      const matchesQuery =
        !q || `${v.reg} ${v.model} ${v.start} ${v.current} ${v.dest} ${v.gpsStatus}`.toLowerCase().includes(q);
      const matchesFilter = filter === 'all' || v.gpsStatus === filter;
      return matchesQuery && matchesFilter;
    });
  }, [vehicles, query, filter]);

  const openLocation = (vehicle: Vehicle) =>
    navigation.navigate('Maps', { vehicleId: vehicle.id, traceNonce: Date.now() });
  const openFuel = (vehicle: Vehicle) => navigation.navigate('Fuel', { vehicleId: vehicle.id });
  const openTrace = (vehicle: Vehicle) => setTraceVehicle(vehicle);
  const startTrace = (rangeLabel: string) => {
    if (!traceVehicle) return;
    const vehicleId = traceVehicle.id;
    setTraceVehicle(null);
    navigation.navigate('Maps', {
      vehicleId,
      traceId: vehicleId,
      traceNonce: Date.now(),
      traceRange: rangeLabel,
    });
  };

  return (
    <>
      <Screen>
        <View style={styles.headerWrap}>
          <BrandHeader />
          <View style={styles.titleRow}>
            <View style={styles.titleTexts}>
              <Text style={[typographyMobile.headingXl, styles.title]}>GPS</Text>
              <Text style={[typographyMobile.bodyMd, styles.muted]}>Live vehicle tracking &amp; trip status</Text>
            </View>
            <Tag tone="accent">
              {filtered.length} {filtered.length === 1 ? 'Vehicle' : 'Vehicles'}
            </Tag>
          </View>

          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search vehicle, city, or route..."
            accessibilityLabel="Search GPS vehicles"
          />

          <View style={styles.filterArea}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
              <Pressable
                onPress={() => setMenuOpen((v) => !v)}
                accessibilityRole="button"
                accessibilityLabel="Filter by status"
                accessibilityState={{ expanded: menuOpen }}
                style={({ pressed }) => [styles.filterButton, pressed && styles.filterButtonPressed]}
              >
                <Icon name="tune" size={18} color={colors.accent} />
                <Text style={[typographyMobile.caption, styles.filterButtonText]}>
                  {filter === 'all' ? 'Filter' : filter}
                </Text>
              </Pressable>
              {filterOptions.map((option) => (
                <Chip
                  key={option.id}
                  label={option.label}
                  pressed={filter === option.id}
                  onPress={() => setFilter(option.id)}
                  accessibilityLabel={`Show ${option.label} vehicles`}
                />
              ))}
            </ScrollView>
            {menuOpen && (
              <FilterMenu<GpsFilter>
                options={filterOptions}
                value={filter}
                onSelect={(id) => {
                  setFilter(id);
                  setMenuOpen(false);
                }}
                accessibilityLabel="Filter GPS vehicles by status"
                style={styles.menu}
              />
            )}
          </View>
        </View>

        {loading ? (
          <LoadingState label="Loading vehicles…" style={styles.stateFill} />
        ) : error ? (
          <ErrorState message={error} onRetry={loadVehicles} style={styles.stateFill} />
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <GpsVehicleCard vehicle={item} onLocation={openLocation} onFuel={openFuel} onTrace={openTrace} />
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <EmptyState
                icon="search"
                title="No vehicles found"
                message="Try a different search or clear the status filter."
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

      <Sheet
        visible={!!traceVehicle}
        onClose={() => setTraceVehicle(null)}
        accessibilityLabel={traceVehicle ? `Trace truck route for ${traceVehicle.reg}` : 'Trace Truck Route'}
      >
        {traceVehicle && (
          <TraceRangePicker
            vehicle={traceVehicle}
            onClose={() => setTraceVehicle(null)}
            onStart={startTrace}
          />
        )}
      </Sheet>
    </>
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
  currentAccent: {
    color: colors.accent,
    fontWeight: '600',
  },
  filterArea: {
    position: 'relative',
  },
  filterRow: {
    alignItems: 'center',
    gap: spacing.xs,
    paddingRight: spacing.md,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.md,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  filterButtonPressed: {
    borderColor: colors.accent,
    transform: [{ scale: 0.97 }],
  },
  filterButtonText: {
    color: colors.foreground,
    fontWeight: '600',
  },
  menu: {
    position: 'absolute',
    left: 0,
    top: 52,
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
});

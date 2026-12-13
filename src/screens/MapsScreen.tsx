import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { colors, layout, radii, shadows, sizes, spacing, tabular, typographyMobile } from '@/theme';
import { vehicles as allVehicles, type Vehicle } from '@/data/vehicles';
import type { MainTabParamList } from '@/navigation/types';
import { BrandHeader } from '@/components/BrandHeader';
import { Icon } from '@/components/Icon';
import { IndiaMap } from '@/components/IndiaMap';
import { Screen } from '@/components/Screen';
import { SearchBar } from '@/components/SearchBar';

type MapsScreenProps = BottomTabScreenProps<MainTabParamList, 'Maps'>;

function fuelTextColor(vehicle: Vehicle): string {
  if (vehicle.fuelStatus === 'Theft Alert') return colors.danger;
  if (vehicle.fuelStatus === 'Low Fuel') return colors.warning;
  return colors.mutedForeground;
}

function fuelAccentColor(vehicle: Vehicle): string {
  if (vehicle.fuelStatus === 'Theft Alert') return colors.danger;
  if (vehicle.fuelStatus === 'Low Fuel') return colors.warning;
  return colors.accent;
}

export function MapsScreen({ route }: MapsScreenProps) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [traceId, setTraceId] = useState<string | null>(null);
  const [traceRange, setTraceRange] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardDismissed, setCardDismissed] = useState(false);
  const [topBarVisible, setTopBarVisible] = useState(true);
  const [resetNonce, setResetNonce] = useState(0);

  const [syncedParamKey, setSyncedParamKey] = useState('');
  const paramKey = `${route.params?.vehicleId ?? ''}|${route.params?.traceId ?? ''}|${route.params?.traceNonce ?? ''}|${route.params?.traceRange ?? ''}`;
  if (paramKey !== syncedParamKey) {
    setSyncedParamKey(paramKey);
    if (route.params?.vehicleId) {
      setSelectedId(route.params.vehicleId);
      setCardDismissed(false);
      setTopBarVisible(true);
      setTraceId(route.params.traceId ?? null);
      setTraceRange(route.params.traceRange ?? null);
    } else if (route.params?.traceId) {
      setTraceId(route.params.traceId);
      setTraceRange(route.params.traceRange ?? null);
    }
  }

  const selected = useMemo(
    () => allVehicles.find((v) => v.id === selectedId) ?? null,
    [selectedId],
  );

  const selectTruck = (vehicle: Vehicle) => {
    setSelectedId(vehicle.id);
    setCardDismissed(false);
  };

  const resetSelection = () => {
    setSelectedId(null);
    setTraceId(null);
    setTraceRange(null);
    setCardDismissed(false);
    setTopBarVisible(true);
  };

  const selectAllTrucks = () => {
    resetSelection();
    setMenuOpen(false);
    setResetNonce((n) => n + 1);
  };

  const handlePanDirection = (direction: 'up' | 'down') => {
    if (direction === 'up') {
      setTopBarVisible(true);
    } else {
      setTopBarVisible(false);
      setMenuOpen(false);
    }
  };

  return (
    <Screen>
      <View style={styles.content}>
        <BrandHeader />

        <View style={styles.mapWrap}>
          <IndiaMap
            vehicles={allVehicles}
            selectedId={selectedId}
            onSelect={selectTruck}
            query={query}
            traceId={traceId}
            resetNonce={resetNonce}
            onPanDirection={handlePanDirection}
            onResetSelection={resetSelection}
            style={styles.map}
          />

          {topBarVisible && (
          <View style={styles.topBar}>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              placeholder="Search truck or location..."
              accessibilityLabel="Search truck or location on map"
              style={styles.search}
            />
            <View style={styles.filterWrap}>
              <Pressable
                onPress={() => setMenuOpen((v) => !v)}
                accessibilityRole="button"
                accessibilityLabel="Filter trucks on map"
                accessibilityState={{ expanded: menuOpen }}
                style={({ pressed }) => [styles.filterButton, pressed && styles.filterButtonPressed]}
              >
                <Icon name="tune" size={20} color={colors.accent} />
                <Text style={[typographyMobile.caption, styles.filterText]} numberOfLines={1}>
                  {selected ? selected.reg : 'Filter'}
                </Text>
              </Pressable>

              {menuOpen && (
                <View style={styles.menu} accessibilityRole="radiogroup" accessibilityLabel="Select truck to locate on map">
                  <Pressable
                    onPress={selectAllTrucks}
                    accessibilityRole="radio"
                    accessibilityLabel="All Trucks"
                    accessibilityState={{ selected: !selected }}
                    style={({ pressed }) => [styles.menuOption, !selected && styles.menuOptionSelected, pressed && styles.menuOptionPressed]}
                  >
                    <Text style={[typographyMobile.caption, styles.menuReg, !selected && styles.menuSelectedText]}>All Trucks</Text>
                    <Text style={[typographyMobile.caption, tabular, styles.muted]}>{allVehicles.length}</Text>
                  </Pressable>
                  <ScrollView style={styles.menuScroll} showsVerticalScrollIndicator={false}>
                    {allVehicles.map((vehicle) => {
                      const isSelected = selectedId === vehicle.id;
                      return (
                        <Pressable
                          key={vehicle.id}
                          onPress={() => {
                            selectTruck(vehicle);
                            setMenuOpen(false);
                          }}
                          accessibilityRole="radio"
                          accessibilityLabel={`${vehicle.reg}, ${vehicle.current}, ${vehicle.fuelStatus}`}
                          accessibilityState={{ selected: isSelected }}
                          style={({ pressed }) => [
                            styles.menuOption,
                            isSelected && styles.menuOptionSelected,
                            pressed && styles.menuOptionPressed,
                          ]}
                        >
                          <View style={styles.menuTexts}>
                            <Text style={[typographyMobile.caption, tabular, styles.menuReg, isSelected && styles.menuSelectedText]} numberOfLines={1}>
                              {vehicle.reg}
                            </Text>
                            <Text style={[typographyMobile.labelSm, { color: fuelTextColor(vehicle) }]} numberOfLines={1}>
                              {vehicle.current} · {vehicle.fuelStatus}
                            </Text>
                          </View>
                          <Icon name="local-shipping" size={20} color={fuelAccentColor(vehicle)} />
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>
              )}
            </View>
          </View>
          )}

          {!!selected && !cardDismissed && (
            <View style={styles.selectedCard}>
              <View style={styles.selectedIdentity}>
                <View style={styles.selectedTile}>
                  <Icon name="local-shipping" size={20} color={colors.accent} />
                </View>
                <View style={styles.selectedTexts}>
                  <Text style={[typographyMobile.bodyStrong, tabular, styles.title]} numberOfLines={1}>
                    {selected.reg} · {selected.model}
                  </Text>
                  <Text style={[typographyMobile.labelSm, styles.muted]} numberOfLines={1}>
                    {traceId === selected.id && traceRange
                      ? `Trace: ${traceRange}`
                      : `${selected.current} (${selected.start} → ${selected.dest})`}
                  </Text>
                </View>
              </View>
              <Pressable
                onPress={() => {
                  setCardDismissed(true);
                  setTopBarVisible(true);
                }}
                accessibilityRole="button"
                accessibilityLabel="Close truck location card"
                style={({ pressed }) => [styles.closeButton, pressed && styles.closeButtonPressed]}
              >
                <Icon name="close" size={18} color={colors.mutedForeground} />
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: layout.pageMargin,
    paddingTop: spacing.md,
    paddingBottom: layout.tabBarContentBottom,
    gap: spacing.lg,
  },
  mapWrap: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  topBar: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    zIndex: 20,
  },
  search: {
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
    ...shadows.header,
  },
  filterButtonPressed: {
    borderColor: colors.accent,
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
    width: 256,
    maxHeight: 300,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.xs,
    gap: spacing.xs,
    ...shadows.elevated,
    zIndex: 30,
  },
  menuScroll: {
    flexGrow: 0,
  },
  menuOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.control,
  },
  menuOptionSelected: {
    backgroundColor: colors.accentSubtle,
  },
  menuOptionPressed: {
    opacity: 0.75,
  },
  menuTexts: {
    flex: 1,
    gap: spacing.xxs,
  },
  menuReg: {
    color: colors.foreground,
    fontWeight: '600',
  },
  menuSelectedText: {
    color: colors.accent,
  },
  muted: {
    color: colors.mutedForeground,
  },
  title: {
    color: colors.foreground,
  },
  selectedCard: {
    position: 'absolute',
    left: spacing.sm,
    right: spacing.sm,
    bottom: spacing.sm,
    zIndex: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.md,
    ...shadows.elevated,
  },
  selectedIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flexShrink: 1,
  },
  selectedTile: {
    width: 36,
    height: 36,
    borderRadius: radii.control,
    backgroundColor: colors.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedTexts: {
    gap: spacing.xxs,
  },
  closeButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radii.pill,
    backgroundColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonPressed: {
    opacity: 0.7,
  },
});

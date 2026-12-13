import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { colors, radii, spacing, typographyMobile } from '@/theme';
import { formatNumber, homeStats } from '@/data/vehicles';
import type { MainTabParamList } from '@/navigation/types';
import { useAuth } from '@/context/AuthContext';
import { BrandHeader } from '@/components/BrandHeader';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { Sheet } from '@/components/Sheet';
import { StatTile } from '@/components/StatTile';

type HomeScreenProps = BottomTabScreenProps<MainTabParamList, 'Home'>;

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { user } = useAuth();
  const [welcomeVisible, setWelcomeVisible] = useState(true);

  return (
    <>
      <Screen scroll>
        <BrandHeader />

        <View style={styles.greeting}>
          <Text style={[typographyMobile.caption, styles.eyebrow]}>Fleet Owner</Text>
          <Text style={[typographyMobile.headingXl, styles.title]}>Welcome back, {user?.name ?? 'Rajesh Sharma'}</Text>
          <Text style={[typographyMobile.bodyMd, styles.muted]}>
            Your fleet is online and synced. Review today’s live vehicle activity below.
          </Text>
        </View>

        <Card style={styles.sectionCard}>
          <SectionHeader title="Vehicle Status" subtitle="Live Fleet" />
          <View style={styles.tiles}>
            <StatTile icon="local-shipping" value={String(homeStats.vehicles.total)} label="Total Vehicle" tone="neutral" />
            <StatTile icon="directions-car" value={String(homeStats.vehicles.running)} label="Running" tone="accent" />
            <StatTile icon="pause-circle" value={String(homeStats.vehicles.idle)} label="Idle" tone="warning" />
          </View>
        </Card>

        <Pressable
          onPress={() => navigation.navigate('Fuel', undefined)}
          accessibilityRole="button"
          accessibilityLabel="Open Fuel Sensor page"
          style={({ pressed }) => [styles.pressableCard, pressed && styles.pressableCardPressed]}
        >
          <View style={styles.sectionHeaderRow}>
            <Text style={[typographyMobile.bodyStrong, styles.cardTitle]}>Fuel Sensor</Text>
            <View style={styles.viewLink}>
              <Text style={[typographyMobile.labelSm, styles.viewText]}>View</Text>
              <Icon name="arrow-forward" size={16} color={colors.accent} />
            </View>
          </View>
          <View style={styles.tiles}>
            <StatTile icon="local-gas-station" value={`${formatNumber(homeStats.fuel.totalLitres)} L`} label="Total Fuel" tone="neutral" />
            <StatTile icon="sensors" value={String(homeStats.fuel.installedCount)} label="Fuel Installed" tone="accent" />
            <StatTile icon="warning" value={String(homeStats.fuel.theftCount)} label="Fuel Theft" tone="danger" />
          </View>
        </Pressable>

        <Card style={styles.sectionCard}>
          <SectionHeader title="Geofencing" subtitle="Live Zones" />
          <View style={styles.tiles}>
            <StatTile icon="radar" value={String(homeStats.geofence.totalZones)} label="Total Zones" tone="neutral" />
            <StatTile icon="my-location" value={String(homeStats.geofence.inside)} label="Inside Zone" tone="accent" />
            <StatTile icon="wrong-location" value={String(homeStats.geofence.out)} label="Out of Zone" tone="warning" />
          </View>
        </Card>
      </Screen>

      <Sheet visible={welcomeVisible} onClose={() => setWelcomeVisible(false)} accessibilityLabel="Welcome to Fleet Maxx">
        <View style={styles.sheetIconTile}>
          <Icon name="waving-hand" size={26} color={colors.accent} />
        </View>
        <View style={styles.sheetText}>
          <Text style={[typographyMobile.headingLg, styles.title]}>Welcome to Fleet Maxx</Text>
          <Text style={[typographyMobile.bodyMd, styles.muted]}>
            Your vehicles, GPS routes, and fuel sensors are synced for today’s operations across India. Tap
            Continue to enter your fleet dashboard.
          </Text>
        </View>
        <Button
          label="Continue"
          icon="arrow-forward"
          fullWidth
          onPress={() => setWelcomeVisible(false)}
          accessibilityLabel="Continue to fleet dashboard"
        />
      </Sheet>
    </>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.sectionHeaderRow}>
      <Text style={[typographyMobile.bodyStrong, styles.cardTitle]}>{title}</Text>
      <Text style={[typographyMobile.labelSm, styles.muted]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  greeting: {
    gap: spacing.xs,
  },
  eyebrow: {
    color: colors.accent,
    fontWeight: '600',
  },
  title: {
    color: colors.foreground,
  },
  muted: {
    color: colors.mutedForeground,
  },
  sectionCard: {
    gap: spacing.lg,
  },
  pressableCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  pressableCardPressed: {
    borderColor: colors.accent,
    transform: [{ scale: 0.97 }],
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  cardTitle: {
    color: colors.foreground,
  },
  viewLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 44,
    justifyContent: 'center',
  },
  viewText: {
    color: colors.accent,
    fontWeight: '600',
  },
  tiles: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'stretch',
  },
  sheetIconTile: {
    width: 48,
    height: 48,
    borderRadius: radii.card,
    backgroundColor: colors.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetText: {
    gap: spacing.sm,
  },
});

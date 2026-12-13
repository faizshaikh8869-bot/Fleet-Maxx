import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, layout, radii, spacing, tabular, typographyMobile, monoSm } from '@/theme';
import { useAuth } from '@/context/AuthContext';
import { BrandHeader } from '@/components/BrandHeader';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Toast } from '@/components/Feedback';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { SettingSwitchRow } from '@/components/SettingSwitchRow';
import { Sheet } from '@/components/Sheet';
import { TextField } from '@/components/TextField';

type Profile = { name: string; company: string; phone: string };

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export function SettingsScreen() {
  const { signOut, user, updateName } = useAuth();
  const [profile, setProfile] = useState<Profile>({
    name: user?.name ?? 'Rajesh Sharma',
    company: 'Sharma Logistics',
    phone: '+91 98204 51290',
  });
  const [editVisible, setEditVisible] = useState(false);
  const [draft, setDraft] = useState<Profile>(profile);
  const [draftError, setDraftError] = useState<string | null>(null);

  const [alerts, setAlerts] = useState({ theft: true, geofence: true, lowFuel: true });
  const [distanceUnit, setDistanceUnit] = useState<'km' | 'mi'>('km');
  const [fuelUnit, setFuelUnit] = useState<'L' | 'Gal'>('L');
  const [syncRate, setSyncRate] = useState<'10s' | '30s' | '60s'>('10s');

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  };

  const openEdit = () => {
    setDraft(profile);
    setDraftError(null);
    setEditVisible(true);
  };

  const saveProfile = () => {
    if (!draft.name.trim() || !draft.company.trim() || !draft.phone.trim()) {
      setDraftError('All fields are required.');
      return;
    }
    setProfile({
      name: draft.name.trim(),
      company: draft.company.trim(),
      phone: draft.phone.trim(),
    });
    updateName(draft.name.trim());
    setEditVisible(false);
    showToast('Profile updated');
  };

  return (
    <>
      <Screen scroll>
        <BrandHeader />

        <View style={styles.heading}>
          <Text style={[typographyMobile.headingXl, styles.title]}>Settings</Text>
          <Text style={[typographyMobile.bodyMd, styles.muted]}>Account profile &amp; fleet preferences</Text>
        </View>

        <Card style={styles.cardGap}>
          <View style={styles.profileRow}>
            <View style={styles.profileIdentity}>
              <View style={styles.avatar} accessibilityLabel={`Profile initials ${initials(profile.name)}`}>
                <Text style={[typographyMobile.headingMd, styles.avatarText]}>{initials(profile.name)}</Text>
              </View>
              <View style={styles.profileTexts}>
                <Text style={[typographyMobile.bodyStrong, styles.title]} numberOfLines={1}>
                  {profile.name}
                </Text>
                <Text style={[typographyMobile.caption, styles.accentText]} numberOfLines={1}>
                  Fleet Owner · {profile.company}
                </Text>
              </View>
            </View>
            <Button
              label="Edit"
              variant="outline"
              size="sm"
              icon="edit"
              iconPosition="left"
              onPress={openEdit}
              accessibilityLabel="Edit profile"
            />
          </View>
          <View style={styles.infoBox}>
            <View style={styles.infoCol}>
              <Text style={[typographyMobile.labelSm, styles.muted]}>Phone</Text>
              <Text style={[monoSm, tabular, styles.title]} numberOfLines={1}>
                {profile.phone}
              </Text>
            </View>
            <View style={styles.infoCol}>
              <Text style={[typographyMobile.labelSm, styles.muted]}>Fleet Size</Text>
              <Text style={[monoSm, tabular, styles.title]} numberOfLines={1}>
                10 Active Trucks
              </Text>
            </View>
          </View>
        </Card>

        <Card style={styles.cardGap}>
          <Text style={[typographyMobile.bodyStrong, styles.title]}>Alerts &amp; Telemetry</Text>
          <SettingSwitchRow
            icon="warning"
            iconBackground={colors.dangerSubtle}
            iconColor={colors.danger}
            title="Fuel Theft Alerts"
            subtitle="Instant alert on sudden tank drop"
            value={alerts.theft}
            onValueChange={(next) => {
              setAlerts((prev) => ({ ...prev, theft: next }));
              showToast(next ? 'Alert enabled' : 'Alert muted');
            }}
            divider
          />
          <SettingSwitchRow
            icon="radar"
            iconBackground={colors.accentSubtle}
            iconColor={colors.accent}
            title="Geofence Alerts"
            subtitle="Notify on route zone entry or exit"
            value={alerts.geofence}
            onValueChange={(next) => {
              setAlerts((prev) => ({ ...prev, geofence: next }));
              showToast(next ? 'Alert enabled' : 'Alert muted');
            }}
            divider
          />
          <SettingSwitchRow
            icon="local-gas-station"
            iconBackground={colors.warningSubtle}
            iconColor={colors.warning}
            title="Low Fuel Warning"
            subtitle="Warn when diesel drops below 25%"
            value={alerts.lowFuel}
            onValueChange={(next) => {
              setAlerts((prev) => ({ ...prev, lowFuel: next }));
              showToast(next ? 'Alert enabled' : 'Alert muted');
            }}
          />
        </Card>

        <Card style={styles.cardGap}>
          <Text style={[typographyMobile.bodyStrong, styles.title]}>Units &amp; GPS Sync</Text>
          <View style={styles.unitRow}>
            <Text style={[typographyMobile.caption, styles.muted]}>Distance Unit</Text>
            <SegmentedControl<'km' | 'mi'>
              label="Distance unit"
              variant="pill"
              value={distanceUnit}
              onChange={(next) => {
                setDistanceUnit(next);
                showToast(`Updated to ${next}`);
              }}
              options={[
                { id: 'km', label: 'km' },
                { id: 'mi', label: 'mi' },
              ]}
              style={styles.unitControl}
            />
          </View>
          <View style={styles.unitRow}>
            <Text style={[typographyMobile.caption, styles.muted]}>Fuel Unit</Text>
            <SegmentedControl<'L' | 'Gal'>
              label="Fuel unit"
              variant="pill"
              value={fuelUnit}
              onChange={(next) => {
                setFuelUnit(next);
                showToast(`Updated to ${next}`);
              }}
              options={[
                { id: 'L', label: 'Liters' },
                { id: 'Gal', label: 'Gallons' },
              ]}
              style={styles.unitControl}
            />
          </View>
          <View style={styles.unitRow}>
            <Text style={[typographyMobile.caption, styles.muted]}>GPS Refresh</Text>
            <SegmentedControl<'10s' | '30s' | '60s'>
              label="GPS refresh interval"
              variant="pill"
              value={syncRate}
              onChange={(next) => {
                setSyncRate(next);
                showToast(`Updated to ${next}`);
              }}
              options={[
                { id: '10s', label: '10s' },
                { id: '30s', label: '30s' },
                { id: '60s', label: '60s' },
              ]}
              style={styles.unitControl}
            />
          </View>
        </Card>

        <View style={styles.actions}>
          <Button
            label="Sync Now"
            variant="outline"
            icon="sync"
            iconPosition="left"
            onPress={() => showToast('All 10 vehicles synced')}
            accessibilityLabel="Sync Now"
            style={styles.actionButton}
          />
          <Button
            label="Sign Out"
            variant="outline"
            icon="logout"
            iconPosition="left"
            onPress={signOut}
            accessibilityLabel="Sign Out"
            style={[styles.actionButton, styles.signOutButton]}
            textStyle={styles.signOutText}
          />
        </View>
      </Screen>

      <View style={styles.toastWrap} pointerEvents="none">
        <Toast message={toast ?? ''} visible={!!toast} />
      </View>

      <Sheet visible={editVisible} onClose={() => setEditVisible(false)} accessibilityLabel="Edit Profile">
        <Text style={[typographyMobile.headingLg, styles.title]}>Edit Profile</Text>
        <View style={styles.form}>
          <TextField
            label="Owner Name"
            value={draft.name}
            onChangeText={(text) => setDraft((prev) => ({ ...prev, name: text }))}
            accessibilityLabel="Owner Name"
          />
          <TextField
            label="Company Name"
            value={draft.company}
            onChangeText={(text) => setDraft((prev) => ({ ...prev, company: text }))}
            accessibilityLabel="Company Name"
          />
          <TextField
            label="Phone Number"
            value={draft.phone}
            onChangeText={(text) => setDraft((prev) => ({ ...prev, phone: text }))}
            keyboardType="phone-pad"
            mono
            accessibilityLabel="Phone Number"
          />
          {!!draftError && (
            <Text style={[typographyMobile.caption, styles.errorText]} accessibilityRole="alert">
              {draftError}
            </Text>
          )}
        </View>
        <View style={styles.sheetActions}>
          <Button
            label="Cancel"
            variant="secondary"
            onPress={() => setEditVisible(false)}
            accessibilityLabel="Cancel editing profile"
            style={styles.sheetAction}
          />
          <Button
            label="Save Changes"
            onPress={saveProfile}
            accessibilityLabel="Save Changes"
            style={styles.sheetAction}
          />
        </View>
      </Sheet>
    </>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: spacing.xs,
  },
  title: {
    color: colors.foreground,
  },
  muted: {
    color: colors.mutedForeground,
  },
  accentText: {
    color: colors.accent,
    fontWeight: '600',
  },
  errorText: {
    color: colors.danger,
  },
  cardGap: {
    gap: spacing.sm,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  profileIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flexShrink: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.accentForeground,
    fontWeight: '600',
  },
  profileTexts: {
    gap: spacing.xxs,
  },
  infoBox: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.muted,
    borderRadius: radii.control,
    padding: spacing.md,
  },
  infoCol: {
    flex: 1,
    gap: spacing.xs,
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    minHeight: 52,
  },
  unitControl: {
    minWidth: 132,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
  signOutButton: {
    backgroundColor: colors.dangerSubtle,
    borderColor: colors.dangerBorder,
  },
  signOutText: {
    color: colors.danger,
  },
  form: {
    gap: spacing.lg,
  },
  sheetActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  sheetAction: {
    flex: 1,
  },
  toastWrap: {
    position: 'absolute',
    left: layout.pageMargin,
    right: layout.pageMargin,
    bottom: layout.tabBarHeight + spacing.lg,
  },
});

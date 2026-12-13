import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { signIn as signInRequest, signUp as signUpRequest } from '@/services/api';
import { colors, spacing, typographyMobile } from '@/theme';
import { BrandHeader } from '@/components/BrandHeader';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Checkbox } from '@/components/Checkbox';
import { Chip } from '@/components/Chip';
import { StatusBanner, type BannerTone } from '@/components/Feedback';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { TextField } from '@/components/TextField';

type AuthMode = 'login' | 'signup';

type BannerState = { message: string; tone: BannerTone } | null;

const fleetSizeOptions = [
  { id: '1-10', label: '1–10 Trucks' },
  { id: '11-50', label: '11–50 Trucks' },
  { id: '50+', label: '50+ Trucks' },
] as const;

type FleetSizeId = (typeof fleetSizeOptions)[number]['id'];

export function AuthScreen() {
  const { signIn } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [banner, setBanner] = useState<BannerState>(null);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginErrors, setLoginErrors] = useState<{ identifier?: string; password?: string }>({});

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [fleetSize, setFleetSize] = useState<FleetSizeId>('1-10');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupLoading, setSignupLoading] = useState(false);
  const [signupErrors, setSignupErrors] = useState<{
    name?: string;
    company?: string;
    phone?: string;
    password?: string;
  }>({});

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setBanner(null);
  };

  const handleLogin = async () => {
    const errors: typeof loginErrors = {};
    if (!identifier.trim()) errors.identifier = 'Enter your phone number or email';
    if (!password) errors.password = 'Enter your password';
    setLoginErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setLoginLoading(true);
    setBanner(null);
    try {
      const user = await signInRequest(identifier, password);
      setBanner({ message: `Signed in as ${identifier.trim()} — Fleet synced`, tone: 'success' });
      setTimeout(() => signIn(user), 650);
    } catch {
      setBanner({ message: 'Sign in failed. Please try again.', tone: 'error' });
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignup = async () => {
    const errors: typeof signupErrors = {};
    if (!name.trim()) errors.name = 'Enter your full name';
    if (!company.trim()) errors.company = 'Enter your company or fleet name';
    if (!phone.trim()) errors.phone = 'Enter your phone number';
    if (!signupPassword) errors.password = 'Create a password';
    else if (signupPassword.length < 8) errors.password = 'Minimum 8 characters';
    setSignupErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSignupLoading(true);
    setBanner(null);
    try {
      const user = await signUpRequest({
        name,
        company,
        phone,
        fleetSize,
        password: signupPassword,
      });
      setBanner({ message: `Account created for ${name.trim()} — Ready to track`, tone: 'success' });
      setTimeout(() => signIn(user), 650);
    } catch {
      setBanner({ message: 'Could not create account. Please try again.', tone: 'error' });
    } finally {
      setSignupLoading(false);
    }
  };

  return (
    <Screen scroll contentContainerStyle={styles.content}>
      <BrandHeader showPortalTag />

      <SegmentedControl<AuthMode>
        label="Authentication mode"
        variant="pill"
        value={mode}
        onChange={switchMode}
        options={[
          { id: 'login', label: 'Login' },
          { id: 'signup', label: 'Sign Up' },
        ]}
      />

      {mode === 'login' ? (
        <Card style={styles.card}>
          <View style={styles.heading}>
            <Text style={[typographyMobile.headingXl, styles.title]}>Sign in to your fleet</Text>
            <Text style={[typographyMobile.bodyMd, styles.muted]}>
              Access live GPS tracking, fuel sensors, and vehicle alerts.
            </Text>
          </View>

          <View style={styles.form}>
            <TextField
              label="Phone Number or Email"
              value={identifier}
              onChangeText={setIdentifier}
              placeholder="+91 98204 51290"
              leadingIcon="person"
              keyboardType="email-address"
              textContentType="username"
              error={loginErrors.identifier}
              accessibilityLabel="Phone Number or Email"
            />
            <TextField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
              leadingIcon="lock"
              password
              textContentType="password"
              error={loginErrors.password}
              accessibilityLabel="Password"
              onSubmitEditing={handleLogin}
            />

            <View style={styles.inlineRow}>
              <Checkbox checked={remember} onToggle={() => setRemember((v) => !v)} label="Keep me signed in" />
              <Button
                label="Forgot password?"
                variant="link"
                size="sm"
                onPress={() => setBanner({ message: 'Password reset link sent to your fleet email', tone: 'info' })}
                accessibilityLabel="Forgot password"
              />
            </View>

            <Button
              label="Sign In"
              icon="arrow-forward"
              fullWidth
              loading={loginLoading}
              onPress={handleLogin}
              accessibilityLabel="Sign In"
            />
          </View>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={[typographyMobile.labelSm, styles.muted]}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <Button
            label="Sign in with Mobile OTP"
            variant="secondary"
            icon="sms"
            iconPosition="left"
            fullWidth
            onPress={() => setBanner({ message: '4-digit OTP sent to your registered mobile number', tone: 'info' })}
            accessibilityLabel="Sign in with Mobile OTP"
          />
        </Card>
      ) : (
        <Card style={styles.card}>
          <View style={styles.heading}>
            <Text style={[typographyMobile.headingXl, styles.title]}>Create fleet account</Text>
            <Text style={[typographyMobile.bodyMd, styles.muted]}>
              Register your transport company to start monitoring vehicles.
            </Text>
          </View>

          <View style={styles.form}>
            <TextField
              label="Full Name"
              value={name}
              onChangeText={setName}
              placeholder="Rajesh Sharma"
              textContentType="name"
              error={signupErrors.name}
              accessibilityLabel="Full Name"
            />
            <TextField
              label="Company / Fleet Name"
              value={company}
              onChangeText={setCompany}
              placeholder="Sharma Logistics Pvt. Ltd."
              autoCapitalize="words"
              error={signupErrors.company}
              accessibilityLabel="Company / Fleet Name"
            />
            <TextField
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholder="+91 98204 51290"
              keyboardType="phone-pad"
              textContentType="telephoneNumber"
              mono
              error={signupErrors.phone}
              accessibilityLabel="Phone Number"
            />

            <View style={styles.fieldGroup}>
              <Text style={[typographyMobile.caption, styles.fieldLabel]}>Fleet Size</Text>
              <View style={styles.chipRow}>
                {fleetSizeOptions.map((option) => (
                  <Chip
                    key={option.id}
                    label={option.label}
                    pressed={fleetSize === option.id}
                    onPress={() => setFleetSize(option.id)}
                    accessibilityLabel={`Fleet size ${option.label}`}
                    style={styles.fleetChip}
                  />
                ))}
              </View>
            </View>

            <TextField
              label="Create Password"
              value={signupPassword}
              onChangeText={setSignupPassword}
              placeholder="Minimum 8 characters"
              password
              textContentType="password"
              error={signupErrors.password}
              accessibilityLabel="Create Password"
              onSubmitEditing={handleSignup}
            />

            <Button
              label="Create Account"
              icon="person-add"
              fullWidth
              loading={signupLoading}
              onPress={handleSignup}
              accessibilityLabel="Create Account"
            />
          </View>
        </Card>
      )}

      <StatusBanner message={banner?.message ?? ''} tone={banner?.tone ?? 'success'} visible={!!banner} />

      <Text style={[typographyMobile.labelSm, styles.muted, styles.footer]}>
        Secured by Fleet India Telematics · 256-bit Encrypted
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.xl,
  },
  card: {
    gap: spacing.lg,
  },
  heading: {
    gap: spacing.xs,
  },
  title: {
    color: colors.foreground,
  },
  muted: {
    color: colors.mutedForeground,
  },
  form: {
    gap: spacing.lg,
  },
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  fieldGroup: {
    gap: spacing.xs,
  },
  fieldLabel: {
    color: colors.foreground,
    fontWeight: '600',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  fleetChip: {
    flexGrow: 1,
  },
  footer: {
    textAlign: 'center',
    fontWeight: '600',
  },
});

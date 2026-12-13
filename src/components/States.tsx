import { ActivityIndicator, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, spacing, typographyMobile } from '@/theme';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';

type LoadingStateProps = {
  label?: string;
  style?: StyleProp<ViewStyle>;
};

export function LoadingState({ label = 'Loading…', style }: LoadingStateProps) {
  return (
    <View style={[styles.wrap, style]} accessibilityRole="progressbar" accessibilityLabel={label}>
      <ActivityIndicator size="large" color={colors.accent} />
      <Text style={[typographyMobile.caption, styles.muted]}>{label}</Text>
    </View>
  );
}

type EmptyStateProps = {
  icon: IconName;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function EmptyState({ icon, title, message, actionLabel, onAction, style }: EmptyStateProps) {
  return (
    <View style={[styles.wrap, style]}>
      <View style={styles.iconCircle}>
        <Icon name={icon} size={26} color={colors.mutedForeground} />
      </View>
      <Text style={[typographyMobile.headingMd, styles.title]}>{title}</Text>
      <Text style={[typographyMobile.caption, styles.muted, styles.center]}>{message}</Text>
      {!!actionLabel && !!onAction && (
        <Button label={actionLabel} onPress={onAction} variant="outline" size="sm" />
      )}
    </View>
  );
}

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function ErrorState({ title = 'Something went wrong', message, onRetry, style }: ErrorStateProps) {
  return (
    <View style={[styles.wrap, style]} accessibilityRole="alert">
      <View style={[styles.iconCircle, styles.errorCircle]}>
        <Icon name="error-outline" size={26} color={colors.danger} />
      </View>
      <Text style={[typographyMobile.headingMd, styles.title]}>{title}</Text>
      <Text style={[typographyMobile.caption, styles.muted, styles.center]}>{message}</Text>
      {!!onRetry && <Button label="Try again" onPress={onRetry} variant="outline" size="sm" />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: radii.pill,
    backgroundColor: colors.muted2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorCircle: {
    backgroundColor: colors.dangerSubtle,
  },
  title: {
    color: colors.foreground,
    textAlign: 'center',
  },
  muted: {
    color: colors.mutedForeground,
  },
  center: {
    textAlign: 'center',
  },
});

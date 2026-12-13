import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, sizes, spacing, typographyMobile } from '@/theme';
import { Icon } from './Icon';
import { Tag } from './Tag';

type BrandHeaderProps = {
  style?: StyleProp<ViewStyle>;
  showPortalTag?: boolean;
};

export function BrandHeader({ style, showPortalTag = false }: BrandHeaderProps) {
  return (
    <View style={[styles.row, style]}>
      <View style={styles.brand}>
        <View style={styles.logo} accessibilityElementsHidden>
          <Icon name="local-shipping" size={24} color={colors.accentForeground} />
        </View>
        <View>
          <Text style={[typographyMobile.headingMd, styles.title]}>Fleet Maxx</Text>
          <Text style={[typographyMobile.caption, styles.subtitle]}>by Fleet India</Text>
        </View>
      </View>
      {showPortalTag && <Tag tone="accent">Fleet Portal</Tag>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logo: {
    width: sizes.logoTile,
    height: sizes.logoTile,
    borderRadius: radii.control,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.foreground,
    lineHeight: 22,
  },
  subtitle: {
    color: colors.mutedForeground,
  },
});

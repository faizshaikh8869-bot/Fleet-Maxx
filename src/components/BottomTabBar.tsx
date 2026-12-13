import { useEffect, useMemo, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { colors, radii, sizes, spacing, typographyMobile } from '@/theme';
import { Icon, type IconName } from './Icon';

const tabIcons: Record<string, IconName> = {
  GPS: 'satellite-alt',
  Maps: 'map',
  Home: 'home',
  Fuel: 'local-gas-station',
  Settings: 'settings',
};

const tabLabels: Record<string, string> = {
  GPS: 'GPS',
  Maps: 'Maps',
  Home: 'Home',
  Fuel: 'Fuel Sensor',
  Settings: 'Settings',
};

const restingOffsets = [4, -4, -8, -4, 4];
const activeOffsets = [-12, -16, -20, -16, -12];

export function BottomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const animValues = useMemo(
    () => state.routes.map((_, index) => new Animated.Value(restingOffsets[index] ?? 0)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.routes.length],
  );
  const prevIndex = useRef(state.index);

  useEffect(() => {
    state.routes.forEach((_, index) => {
      const target = (index === state.index ? activeOffsets[index] : restingOffsets[index]) ?? 0;
      Animated.spring(animValues[index] as Animated.Value, {
        toValue: target,
        speed: 18,
        bounciness: 4,
        useNativeDriver: true,
      }).start();
    });
    prevIndex.current = state.index;
  }, [state.index, state.routes, animValues]);

  return (
    <View style={[styles.root, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
      <Svg
        viewBox="0 0 390 108"
        preserveAspectRatio="none"
        style={StyleSheet.absoluteFill}
        accessibilityElementsHidden
      >
        <Path
          d="M 0,44 Q 195,-20 390,44 L 390,108 L 0,108 Z"
          fill={colors.surface}
          stroke={colors.border}
          strokeWidth={1}
        />
      </Svg>
      <View style={styles.row} accessibilityRole="tablist" accessibilityLabel="Fleet Maxx sections">
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const isCenter = route.name === 'Home';
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Animated.View
              key={route.key}
              style={[
                styles.slot,
                isCenter && styles.slotCenter,
                { transform: [{ translateY: animValues[index] ?? 0 }] },
              ]}
            >
              <Pressable
                onPress={onPress}
                accessibilityRole="tab"
                accessibilityLabel={descriptors[route.key]?.options.title ?? tabLabels[route.name]}
                accessibilityState={{ selected: isFocused }}
                style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
              >
                <View
                  style={[
                    styles.pill,
                    isFocused ? styles.pillActive : styles.pillIdle,
                    isCenter && isFocused && styles.pillCenterActive,
                  ]}
                >
                  <Icon
                    name={tabIcons[route.name] ?? 'home'}
                    size={isFocused ? 22 : 20}
                    color={isFocused ? colors.accentForeground : colors.mutedForeground}
                  />
                </View>
                <Text
                  style={[
                    typographyMobile.labelSm,
                    styles.label,
                    isFocused ? styles.labelActive : styles.labelIdle,
                  ]}
                  numberOfLines={1}
                >
                  {tabLabels[route.name] ?? route.name}
                </Text>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: 96,
    paddingTop: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.xs,
  },
  slot: {
    flex: 1,
  },
  slotCenter: {
    flex: 1.35,
  },
  button: {
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    borderRadius: radii.card,
  },
  buttonPressed: {
    transform: [{ scale: 0.95 }],
  },
  pill: {
    width: sizes.tabIcon,
    height: sizes.tabIcon,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillIdle: {
    backgroundColor: 'transparent',
  },
  pillActive: {
    width: sizes.tabIconActive,
    height: sizes.tabIconActive,
    backgroundColor: colors.accent,
  },
  pillCenterActive: {
    width: 52,
    height: 52,
  },
  label: {
    fontWeight: '600',
  },
  labelIdle: {
    color: colors.mutedForeground,
  },
  labelActive: {
    color: colors.accent,
  },
});

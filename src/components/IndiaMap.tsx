import { useCallback, useEffect, useRef, useState } from 'react';
import { PanResponder, Pressable, StyleSheet, Text, View, type PanResponderInstance, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { colors, radii, sizes, spacing, tabular, typographyMobile } from '@/theme';
import type { Vehicle } from '@/data/vehicles';
import { Icon } from './Icon';

type IndiaMapProps = {
  vehicles: Vehicle[];
  selectedId: string | null;
  onSelect: (vehicle: Vehicle) => void;
  query: string;
  traceId?: string | null;
  resetNonce?: number;
  onPanDirection?: (direction: 'up' | 'down') => void;
  onResetSelection?: () => void;
  style?: StyleProp<ViewStyle>;
};

const WORLD = 900;
const initialTransform = { x: -255, y: -180, scale: 1 };

function pinColor(v: Vehicle): string {
  if (v.fuelStatus === 'Theft Alert') return colors.danger;
  if (v.fuelStatus === 'Low Fuel') return colors.warning;
  return colors.accent;
}

export function IndiaMap({
  vehicles,
  selectedId,
  onSelect,
  query,
  traceId = null,
  resetNonce = 0,
  onPanDirection,
  onResetSelection,
  style,
}: IndiaMapProps) {
  const [transform, setTransform] = useState(initialTransform);
  const [panResponder, setPanResponder] = useState<PanResponderInstance | null>(null);
  const transformRef = useRef(initialTransform);
  const panStart = useRef({ tx: 0, ty: 0 });
  const panPrevY = useRef(0);
  const viewportRef = useRef({ width: 358, height: 540 });
  const panDirectionRef = useRef(onPanDirection);

  useEffect(() => {
    panDirectionRef.current = onPanDirection;
  }, [onPanDirection]);

  useEffect(() => {
    transformRef.current = transform;
  }, [transform]);

  useEffect(() => {
    setPanResponder(
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) > 6 || Math.abs(g.dy) > 6,
        onPanResponderGrant: (_e, g) => {
          panStart.current = { tx: transformRef.current.x, ty: transformRef.current.y };
          panPrevY.current = g.moveY;
        },
        onPanResponderMove: (_e, g) => {
          const next = {
            ...transformRef.current,
            x: panStart.current.tx + g.dx,
            y: panStart.current.ty + g.dy,
          };
          transformRef.current = next;
          setTransform(next);
          const stepY = g.moveY - panPrevY.current;
          panPrevY.current = g.moveY;
          if (stepY < -3) panDirectionRef.current?.('up');
          else if (stepY > 3) panDirectionRef.current?.('down');
        },
        onPanResponderRelease: () => {
          const next = clampTransform(transformRef.current);
          transformRef.current = next;
          setTransform(next);
        },
      }),
    );
  }, []);

  const applyTransform = useCallback((next: { x: number; y: number; scale: number }) => {
    const clamped = clampTransform(next);
    transformRef.current = clamped;
    setTransform(clamped);
  }, []);

  const zoomBy = (delta: number) => {
    const current = transformRef.current;
    const vw = viewportRef.current.width;
    const vh = viewportRef.current.height;
    const cx = (vw / 2 - current.x) / current.scale;
    const cy = (vh / 2 - current.y) / current.scale;
    const nextScale = Math.min(1.8, Math.max(0.75, +(current.scale + delta).toFixed(2)));
    applyTransform({
      scale: nextScale,
      x: vw / 2 - cx * nextScale,
      y: vh / 2 - cy * nextScale,
    });
  };

  const recenter = () => {
    applyTransform(initialTransform);
    onResetSelection?.();
  };

  const centerOnVehicle = useCallback(
    (vehicle: Vehicle, scale: number) => {
      const vw = viewportRef.current.width;
      const vh = viewportRef.current.height;
      applyTransform({
        scale,
        x: vw / 2 - vehicle.mapX * scale,
        y: vh / 2 - vehicle.mapY * scale,
      });
    },
    [applyTransform],
  );

  useEffect(() => {
    if (!selectedId) return;
    const vehicle = vehicles.find((v) => v.id === selectedId);
    if (vehicle) centerOnVehicle(vehicle, 1.25);
  }, [selectedId, vehicles, centerOnVehicle]);

  const [prevResetNonce, setPrevResetNonce] = useState(0);
  if (resetNonce !== prevResetNonce) {
    setPrevResetNonce(resetNonce);
    if (resetNonce > 0) setTransform(initialTransform);
  }

  const searchQuery = query.trim().toLowerCase();
  useEffect(() => {
    if (!searchQuery) return;
    const first = vehicles.find((v) =>
      `${v.reg} ${v.model} ${v.start} ${v.current} ${v.dest}`.toLowerCase().includes(searchQuery),
    );
    if (first) centerOnVehicle(first, 1.15);
  }, [searchQuery, vehicles, centerOnVehicle]);

  const q = query.trim().toLowerCase();
  const visible = q
    ? vehicles.filter((v) => `${v.reg} ${v.model} ${v.current} ${v.start} ${v.dest}`.toLowerCase().includes(q))
    : vehicles;
  const traceVehicle = traceId ? vehicles.find((v) => v.id === traceId) : undefined;

  return (
    <View style={[styles.viewport, style]}>
      <View
        style={styles.canvas}
        {...(panResponder?.panHandlers ?? {})}
        onLayout={(e) => {
          viewportRef.current = { width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height };
        }}
      >
        <View
          style={[
            styles.world,
            {
              transform: [
                { translateX: transform.x },
                { translateY: transform.y },
                { scale: transform.scale },
              ],
            },
          ]}
        >
          <Svg width={WORLD} height={WORLD} viewBox="0 0 900 900">
            <Rect x={0} y={0} width={900} height={900} fill={colors.muted2} />
            <Path d="M 80,60 L 820,60 L 840,560 L 680,820 L 420,860 L 180,760 L 90,460 Z" fill={colors.muted} />
            <Rect x={260} y={210} width={120} height={75} rx={18} fill={colors.muted2} />
            <Rect x={480} y={420} width={140} height={95} rx={22} fill={colors.muted2} />
            <Rect x={280} y={610} width={110} height={80} rx={16} fill={colors.muted2} />
            <G stroke={colors.border} strokeWidth={1} opacity={0.7}>
              <Line x1={150} y1={120} x2={780} y2={120} />
              <Line x1={150} y1={260} x2={780} y2={260} />
              <Line x1={150} y1={400} x2={780} y2={400} />
              <Line x1={150} y1={540} x2={780} y2={540} />
              <Line x1={150} y1={680} x2={780} y2={680} />
              <Line x1={220} y1={80} x2={220} y2={820} />
              <Line x1={360} y1={80} x2={360} y2={820} />
              <Line x1={500} y1={80} x2={500} y2={820} />
              <Line x1={640} y1={80} x2={640} y2={820} />
            </G>
            <G fill="none" strokeLinecap="round" strokeLinejoin="round">
              <Path d="M 410,120 L 425,210 L 440,360 L 450,520 L 440,670 L 455,790" stroke={colors.surface} strokeWidth={10} />
              <Path d="M 410,120 L 425,210 L 440,360 L 450,520 L 440,670 L 455,790" stroke={colors.warningDot} strokeWidth={4} />
              <Path d="M 425,210 L 330,275 L 250,410 L 235,540 L 285,575 L 405,675 L 510,695" stroke={colors.surface} strokeWidth={10} />
              <Path d="M 425,210 L 330,275 L 250,410 L 235,540 L 285,575 L 405,675 L 510,695" stroke={colors.warningDot} strokeWidth={4} />
              <Path d="M 425,210 L 535,265 L 690,385 L 605,570 L 510,695 L 460,785" stroke={colors.surface} strokeWidth={8} />
              <Path d="M 425,210 L 535,265 L 690,385 L 605,570 L 510,695 L 460,785" stroke={colors.borderStrong} strokeWidth={3} />
            </G>
            <G fill={colors.mutedForeground} fontSize={11} fontWeight="600">
              <SvgText x={435} y={135}>Karnal</SvgText>
              <SvgText x={435} y={205}>Delhi NCR</SvgText>
              <SvgText x={315} y={265}>Jaipur</SvgText>
              <SvgText x={545} y={260}>Lucknow</SvgText>
              <SvgText x={210} y={405}>Ahmedabad</SvgText>
              <SvgText x={698} y={385}>Kolkata</SvgText>
              <SvgText x={195} y={545}>Mumbai</SvgText>
              <SvgText x={292} y={588}>Pune</SvgText>
              <SvgText x={615} y={575}>Vizag</SvgText>
              <SvgText x={370} y={692}>Bengaluru</SvgText>
              <SvgText x={518} y={702}>Chennai</SvgText>
              <SvgText x={468} y={795}>Madurai</SvgText>
            </G>
            {!!traceVehicle && (
              <G>
                <Path
                  d={`M ${traceVehicle.startX},${traceVehicle.startY} L ${traceVehicle.mapX},${traceVehicle.mapY}`}
                  fill="none"
                  stroke={colors.accent}
                  strokeWidth={5}
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                />
                <Circle cx={traceVehicle.startX} cy={traceVehicle.startY} r={10} fill={colors.warning} stroke={colors.surface} strokeWidth={2.5} />
                <Rect x={traceVehicle.startX + 12} y={traceVehicle.startY - 11} width={84} height={20} rx={6} fill={colors.surface} stroke={colors.warning} strokeWidth={1} />
                <SvgText x={traceVehicle.startX + 18} y={traceVehicle.startY + 3} fill={colors.warning} fontSize={10} fontWeight="600">
                  Start of Truck
                </SvgText>
              </G>
            )}
          </Svg>
          {visible.map((vehicle) => {
            const selected = selectedId === vehicle.id;
            return (
              <Pressable
                key={vehicle.id}
                onPress={() => onSelect(vehicle)}
                accessibilityRole="button"
                accessibilityLabel={`${vehicle.reg}, ${vehicle.current}`}
                accessibilityState={{ selected }}
                style={[styles.marker, { left: vehicle.mapX - 22, top: vehicle.mapY - 22 }]}
                hitSlop={4}
              >
                <View
                  style={[
                    styles.pin,
                    { backgroundColor: pinColor(vehicle), borderColor: colors.surface },
                    selected && styles.pinSelected,
                  ]}
                >
                  <Icon name="local-shipping" size={18} color={colors.accentForeground} />
                </View>
                <View
                  style={[
                    styles.markerLabel,
                    vehicle.fuelStatus === 'Theft Alert' && styles.markerLabelTheft,
                    vehicle.fuelStatus === 'Low Fuel' && styles.markerLabelLow,
                    vehicle.fuelStatus === 'Normal' && styles.markerLabelNormal,
                  ]}
                >
                  <Text
                    style={[
                      typographyMobile.labelSm,
                      tabular,
                      styles.markerText,
                      vehicle.fuelStatus === 'Theft Alert' && styles.markerTextTheft,
                      vehicle.fuelStatus === 'Low Fuel' && styles.markerTextLow,
                    ]}
                    numberOfLines={1}
                  >
                    {vehicle.reg}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.controls, selectedId ? styles.controlsRaised : undefined]}>
        <MapControl label="Zoom in map" icon="add" onPress={() => zoomBy(0.2)} />
        <MapControl label="Zoom out map" icon="remove" onPress={() => zoomBy(-0.2)} />
        <MapControl label="Reset map view" icon="my-location" accent onPress={recenter} />
      </View>

      <View style={styles.attribution} pointerEvents="none">
        <Text style={[typographyMobile.labelSm, styles.attributionText]}>Live Fleet Map</Text>
      </View>
    </View>
  );
}

function clampTransform(t: { x: number; y: number; scale: number }) {
  const worldSize = WORLD * t.scale;
  const minX = Math.min(0, 360 - worldSize);
  const minY = Math.min(0, 540 - worldSize);
  return {
    ...t,
    x: Math.max(minX, Math.min(0, t.x)),
    y: Math.max(minY, Math.min(0, t.y)),
  };
}

function MapControl({
  label,
  icon,
  onPress,
  accent = false,
}: {
  label: string;
  icon: 'add' | 'remove' | 'my-location';
  onPress: () => void;
  accent?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.control, pressed && styles.controlPressed]}
    >
      <Icon name={icon} size={20} color={accent ? colors.accent : colors.foreground} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  viewport: {
    flex: 1,
    minHeight: 540,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.muted,
    overflow: 'hidden',
  },
  canvas: {
    flex: 1,
    overflow: 'hidden',
  },
  world: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: WORLD,
    height: WORLD,
  },
  marker: {
    position: 'absolute',
    width: 44,
    minHeight: 44,
    alignItems: 'center',
    gap: 2,
  },
  pin: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinSelected: {
    transform: [{ scale: 1.2 }],
    borderColor: colors.foreground,
  },
  markerLabel: {
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: 2,
    borderRadius: radii.sm,
    borderWidth: 1,
    backgroundColor: colors.surface,
  },
  markerLabelNormal: {
    borderColor: colors.border,
  },
  markerLabelTheft: {
    backgroundColor: colors.dangerSubtle,
    borderColor: colors.danger,
  },
  markerLabelLow: {
    borderColor: colors.warning,
  },
  markerTextTheft: {
    color: colors.danger,
  },
  markerTextLow: {
    color: colors.warning,
  },
  markerText: {
    color: colors.foreground,
    fontWeight: '600',
  },
  controls: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.xl,
    gap: spacing.xs,
  },
  controlsRaised: {
    bottom: 104,
  },
  control: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlPressed: {
    transform: [{ scale: 0.95 }],
    borderColor: colors.accent,
  },
  attribution: {
    position: 'absolute',
    left: spacing.sm,
    bottom: spacing.sm,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  attributionText: {
    color: colors.mutedForeground,
    fontWeight: '600',
  },
});

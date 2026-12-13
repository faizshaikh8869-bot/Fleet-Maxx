import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, sizes, spacing, tabular, typographyMobile, monoSm } from '@/theme';
import type { Vehicle } from '@/data/vehicles';
import { Button } from './Button';
import { Icon } from './Icon';

type TraceRangePickerProps = {
  vehicle: Vehicle;
  onClose: () => void;
  onStart: (rangeLabel: string) => void;
};

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const shortMonthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const weekdayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function TraceRangePicker({ vehicle, onClose, onStart }: TraceRangePickerProps) {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(11);
  const [startDay, setStartDay] = useState<number | null>(5);
  const [endDay, setEndDay] = useState<number | null>(12);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const rangeLabel = useMemo(() => {
    const short = shortMonthNames[month];
    if (startDay && endDay) {
      const s = Math.min(startDay, endDay);
      const e = Math.max(startDay, endDay);
      return `${short} ${s} – ${short} ${e}, ${year}`;
    }
    if (startDay) return `${short} ${startDay}, ${year} (tap end date)`;
    return `${short} ${year}`;
  }, [month, startDay, endDay, year]);

  const changeMonth = (delta: number) => {
    let nextMonth = month + delta;
    let nextYear = year;
    if (nextMonth < 0) {
      nextMonth = 11;
      nextYear -= 1;
    }
    if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }
    setMonth(nextMonth);
    setYear(nextYear);
    setStartDay(1);
    setEndDay(7);
  };

  const pickDay = (day: number) => {
    if (startDay && !endDay) {
      setEndDay(day);
    } else {
      setStartDay(day);
      setEndDay(null);
    }
  };

  const edgeStart = startDay && endDay ? Math.min(startDay, endDay) : startDay;
  const edgeEnd = startDay && endDay ? Math.max(startDay, endDay) : startDay;

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <View style={styles.headerIdentity}>
          <View style={styles.tile}>
            <Icon name="route" size={20} color={colors.accent} />
          </View>
          <View style={styles.headerTexts}>
            <Text style={[typographyMobile.bodyStrong, styles.title]}>Trace Truck Route</Text>
            <Text style={[monoSm, tabular, styles.muted]} numberOfLines={1}>
              {vehicle.reg} · {vehicle.model}
            </Text>
          </View>
        </View>
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close trace calendar"
          style={({ pressed }) => [styles.closeButton, pressed && styles.closePressed]}
        >
          <Icon name="close" size={18} color={colors.mutedForeground} />
        </Pressable>
      </View>

      <View style={styles.monthBar}>
        <Pressable
          onPress={() => changeMonth(-1)}
          accessibilityRole="button"
          accessibilityLabel="Previous month"
          style={({ pressed }) => [styles.navButton, pressed && styles.navPressed]}
        >
          <Icon name="chevron-left" size={20} color={colors.foreground} />
        </Pressable>
        <Text style={[typographyMobile.bodyStrong, styles.title]}>
          {monthNames[month]} {year}
        </Text>
        <Pressable
          onPress={() => changeMonth(1)}
          accessibilityRole="button"
          accessibilityLabel="Next month"
          style={({ pressed }) => [styles.navButton, pressed && styles.navPressed]}
        >
          <Icon name="chevron-right" size={20} color={colors.foreground} />
        </Pressable>
      </View>

      <View style={styles.calendar}>
        <View style={styles.weekRow}>
          {weekdayLabels.map((label, index) => (
            <Text key={`${label}-${index}`} style={[typographyMobile.caption, styles.weekday]}>
              {label}
            </Text>
          ))}
        </View>
        <View style={styles.grid}>
          {cells.map((day, index) => {
            if (day === null) return <View key={`blank-${index}`} style={styles.cell} />;
            const isEdge = day === edgeStart || day === edgeEnd;
            const inRange = !!startDay && !!endDay && day > (edgeStart ?? 0) && day < (edgeEnd ?? 0);
            return (
              <Pressable
                key={day}
                onPress={() => pickDay(day)}
                accessibilityRole="button"
                accessibilityLabel={`${monthNames[month]} ${day}, ${year}`}
                accessibilityState={{ selected: isEdge }}
                style={({ pressed }) => [
                  styles.cell,
                  styles.dayCell,
                  isEdge && styles.dayEdge,
                  inRange && styles.dayInRange,
                  pressed && styles.dayPressed,
                ]}
              >
                <Text
                  style={[
                    monoSm,
                    tabular,
                    isEdge ? styles.dayEdgeText : inRange ? styles.dayInRangeText : styles.dayText,
                  ]}
                >
                  {day}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.summaryRow}>
        <Text style={[typographyMobile.caption, styles.muted]}>Selected Range</Text>
        <Text style={[monoSm, tabular, styles.summaryValue]} numberOfLines={1}>
          {rangeLabel}
        </Text>
      </View>

      <Button
        label="Start of Truck Trace"
        icon="play-arrow"
        iconPosition="left"
        fullWidth
        onPress={() => onStart(rangeLabel)}
        accessibilityLabel="Start of Truck Trace"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  headerIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  tile: {
    width: 36,
    height: 36,
    borderRadius: radii.control,
    backgroundColor: colors.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTexts: {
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
  closePressed: {
    opacity: 0.7,
  },
  navButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navPressed: {
    backgroundColor: colors.muted2,
  },
  monthBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.muted,
    borderRadius: radii.control,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  calendar: {
    gap: spacing.xs,
  },
  weekRow: {
    flexDirection: 'row',
  },
  weekday: {
    flex: 1,
    textAlign: 'center',
    color: colors.mutedForeground,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: `${100 / 7}%`,
    height: sizes.touchTarget,
  },
  dayCell: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
  },
  dayEdge: {
    backgroundColor: colors.accent,
  },
  dayInRange: {
    backgroundColor: colors.accentSubtle,
  },
  dayPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.94 }],
  },
  dayText: {
    color: colors.foreground,
  },
  dayEdgeText: {
    color: colors.accentForeground,
    fontWeight: '600',
  },
  dayInRangeText: {
    color: colors.accent,
    fontWeight: '600',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    backgroundColor: colors.muted,
    borderRadius: radii.control,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: sizes.touchTarget,
  },
  summaryValue: {
    color: colors.accent,
    fontWeight: '600',
  },
  title: {
    color: colors.foreground,
  },
  muted: {
    color: colors.mutedForeground,
  },
});

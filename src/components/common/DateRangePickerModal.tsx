import React, { useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import {
  Colors,
  Spacing,
  FontSize,
  FontWeight,
  BorderRadius,
} from "../../constants";

const SCREEN_WIDTH = Dimensions.get("window").width;
const DAY_SIZE = Math.floor(
  (SCREEN_WIDTH - Spacing.xl * 2 - 6 * Spacing.xs) / 7,
);
const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

interface DateRangePickerModalProps {
  visible: boolean;
  startDate: string; // DD/MM/YYYY or empty
  endDate: string; // DD/MM/YYYY or empty
  onApply: (startDate: string, endDate: string) => void;
  onCancel: () => void;
}

/** Parse a DD/MM/YYYY string into a Date, or return null. */
const parseDMY = (str: string): Date | null => {
  if (!str) return null;
  const parts = str.split("/");
  if (parts.length !== 3) return null;
  const [dd, mm, yyyy] = parts.map(Number);
  const d = new Date(yyyy, mm - 1, dd);
  if (d.getDate() !== dd || d.getMonth() !== mm - 1) return null;
  return d;
};

/** Format a Date as DD/MM/YYYY. */
const formatDMY = (d: Date): string => {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
};

/** Format a Date for the header display: "Oct 12, 2023". */
const formatDisplay = (d: Date | null): string => {
  if (!d) return "Select";
  return `${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
};

/** Check if two dates are the same calendar day. */
const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

/** Check if d is strictly between a and b. */
const isBetween = (d: Date, a: Date, b: Date): boolean => {
  const t = d.getTime();
  return t > a.getTime() && t < b.getTime();
};

/** Get days in a month grid (including trailing days from prev/next month). */
const getMonthGrid = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells: { date: Date; inMonth: boolean }[] = [];

  // Previous month trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({
      date: new Date(year, month - 1, daysInPrevMonth - i),
      inMonth: false,
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), inMonth: true });
  }

  // Next month leading days to fill the last week
  const remainder = cells.length % 7;
  if (remainder > 0) {
    for (let i = 1; i <= 7 - remainder; i++) {
      cells.push({ date: new Date(year, month + 1, i), inMonth: false });
    }
  }

  return cells;
};

/**
 * A bottom-sheet date range picker modal.
 * The user taps a day to set the start date, then taps another day to set end date.
 * Matching the design: slide-up panel with calendar, header showing selected range,
 * and Apply/Cancel buttons.
 */
const DateRangePickerModal: React.FC<DateRangePickerModalProps> = ({
  visible,
  startDate,
  endDate,
  onApply,
  onCancel,
}) => {
  const initialStart = parseDMY(startDate);
  const initialEnd = parseDMY(endDate);

  const [selectedStart, setSelectedStart] = useState<Date | null>(initialStart);
  const [selectedEnd, setSelectedEnd] = useState<Date | null>(initialEnd);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const ref = initialStart || new Date();
    return { year: ref.getFullYear(), month: ref.getMonth() };
  });

  // Reset state when modal opens
  React.useEffect(() => {
    if (visible) {
      const s = parseDMY(startDate);
      const e = parseDMY(endDate);
      setSelectedStart(s);
      setSelectedEnd(e);
      const ref = s || new Date();
      setCurrentMonth({ year: ref.getFullYear(), month: ref.getMonth() });
    }
  }, [visible, startDate, endDate]);

  const grid = useMemo(
    () => getMonthGrid(currentMonth.year, currentMonth.month),
    [currentMonth],
  );

  const goToPrevMonth = useCallback(() => {
    setCurrentMonth((prev) => {
      const m = prev.month - 1;
      return m < 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: m };
    });
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentMonth((prev) => {
      const m = prev.month + 1;
      return m > 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: m };
    });
  }, []);

  const handleDayPress = useCallback(
    (date: Date) => {
      setSelectedStart((prevStart) => {
        // If no start selected, or both are already selected → start fresh
        if (!prevStart || (prevStart && selectedEnd)) {
          setSelectedEnd(null);
          return date;
        }
        // If start is selected but no end → set end
        if (date.getTime() < prevStart.getTime()) {
          // Tapped before start → swap: new tap becomes start, old start becomes end
          setSelectedEnd(prevStart);
          return date;
        }
        setSelectedEnd(date);
        return prevStart;
      });
    },
    [selectedEnd],
  );

  const handleClear = useCallback(() => {
    setSelectedStart(null);
    setSelectedEnd(null);
  }, []);

  const handleApply = useCallback(() => {
    onApply(
      selectedStart ? formatDMY(selectedStart) : "",
      selectedEnd ? formatDMY(selectedEnd) : "",
    );
  }, [selectedStart, selectedEnd, onApply]);

  const monthLabel = `${MONTH_NAMES[currentMonth.month]} ${currentMonth.year}`;

  const renderDay = (cell: { date: Date; inMonth: boolean }, index: number) => {
    const { date, inMonth } = cell;

    const isStart = selectedStart ? isSameDay(date, selectedStart) : false;
    const isEnd = selectedEnd ? isSameDay(date, selectedEnd) : false;
    const isInRange =
      selectedStart && selectedEnd
        ? isBetween(date, selectedStart, selectedEnd)
        : false;

    const isSelected = isStart || isEnd;

    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.dayCell,
          isInRange && inMonth && styles.dayInRange,
          isStart && inMonth && styles.dayRangeStart,
          isEnd && inMonth && styles.dayRangeEnd,
        ]}
        onPress={() => inMonth && handleDayPress(date)}
        activeOpacity={inMonth ? 0.7 : 1}
      >
        <View
          style={[styles.dayInner, isSelected && inMonth && styles.daySelected]}
        >
          <Text
            style={[
              styles.dayText,
              !inMonth && styles.dayTextOutside,
              isSelected && inMonth && styles.dayTextSelected,
              isInRange && inMonth && styles.dayTextInRange,
            ]}
          >
            {date.getDate()}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* Drag handle */}
          <View style={styles.handleBar} />

          {/* Header row */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={onCancel}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Feather name="x" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Select project dates</Text>
            <TouchableOpacity onPress={handleClear}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          </View>

          {/* Selected date range display */}
          <View style={styles.rangeDisplay}>
            <View style={styles.rangeItem}>
              <Text style={styles.rangeLabel}>START DATE</Text>
              <Text
                style={[
                  styles.rangeValue,
                  !selectedStart && styles.rangePlaceholder,
                ]}
              >
                {formatDisplay(selectedStart)}
              </Text>
            </View>
            <View style={styles.rangeItem}>
              <Text style={styles.rangeLabel}>END DATE</Text>
              <Text
                style={[
                  styles.rangeValue,
                  !selectedEnd && styles.rangePlaceholder,
                ]}
              >
                {formatDisplay(selectedEnd)}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.calendarScroll}
          >
            {/* Month navigator */}
            <View style={styles.monthNav}>
              <Text style={styles.monthLabel}>{monthLabel}</Text>
              <View style={styles.monthArrows}>
                <TouchableOpacity
                  onPress={goToPrevMonth}
                  style={styles.arrowBtn}
                >
                  <Feather
                    name="chevron-left"
                    size={22}
                    color={Colors.textPrimary}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={goToNextMonth}
                  style={styles.arrowBtn}
                >
                  <Feather
                    name="chevron-right"
                    size={22}
                    color={Colors.textPrimary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Weekday headers */}
            <View style={styles.weekRow}>
              {WEEK_DAYS.map((d, i) => (
                <View key={i} style={styles.weekDayCell}>
                  <Text style={styles.weekDayText}>{d}</Text>
                </View>
              ))}
            </View>

            {/* Calendar grid */}
            <View style={styles.gridContainer}>
              {Array.from({ length: Math.ceil(grid.length / 7) }).map(
                (_, weekIdx) => (
                  <View key={weekIdx} style={styles.weekRow}>
                    {grid
                      .slice(weekIdx * 7, weekIdx * 7 + 7)
                      .map((cell, dayIdx) =>
                        renderDay(cell, weekIdx * 7 + dayIdx),
                      )}
                  </View>
                ),
              )}
            </View>
          </ScrollView>

          <View style={styles.divider} />

          {/* Bottom buttons */}
          <View style={styles.bottomButtons}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.applyBtn,
                (!selectedStart || !selectedEnd) && styles.applyBtnDisabled,
              ]}
              onPress={handleApply}
              disabled={!selectedStart || !selectedEnd}
            >
              <Text style={styles.applyBtnText}>Apply Selection</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    maxHeight: "85%",
    paddingBottom: Spacing.xxl,
  },
  handleBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: "center",
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  clearText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semiBold,
    color: Colors.primary,
  },

  // Range display
  rangeDisplay: {
    flexDirection: "row",
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    gap: Spacing.xl,
  },
  rangeItem: {
    flex: 1,
  },
  rangeLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.textMuted,
    letterSpacing: 0.5,
    marginBottom: Spacing.xs,
  },
  rangeValue: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  rangePlaceholder: {
    color: Colors.textMuted,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginHorizontal: Spacing.xl,
  },

  calendarScroll: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },

  // Month navigation
  monthNav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  monthLabel: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  monthArrows: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  arrowBtn: {
    padding: Spacing.xs,
  },

  // Weekday row
  weekRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  weekDayCell: {
    width: DAY_SIZE,
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  weekDayText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.textMuted,
  },

  // Day cells
  gridContainer: {
    marginBottom: Spacing.md,
  },
  dayCell: {
    width: DAY_SIZE,
    height: DAY_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  dayInner: {
    width: DAY_SIZE - 6,
    height: DAY_SIZE - 6,
    borderRadius: (DAY_SIZE - 6) / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  dayText: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
  },
  dayTextOutside: {
    color: Colors.textMuted,
    opacity: 0.4,
  },
  daySelected: {
    backgroundColor: Colors.primary,
  },
  dayTextSelected: {
    color: Colors.white,
    fontWeight: FontWeight.bold,
  },
  dayInRange: {
    backgroundColor: Colors.primaryLight + "30", // 30% opacity
  },
  dayTextInRange: {
    color: Colors.primary,
    fontWeight: FontWeight.semiBold,
  },
  dayRangeStart: {
    backgroundColor: Colors.primaryLight + "30",
    borderTopLeftRadius: DAY_SIZE / 2,
    borderBottomLeftRadius: DAY_SIZE / 2,
  },
  dayRangeEnd: {
    backgroundColor: Colors.primaryLight + "30",
    borderTopRightRadius: DAY_SIZE / 2,
    borderBottomRightRadius: DAY_SIZE / 2,
  },

  // Bottom buttons
  bottomButtons: {
    flexDirection: "row",
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelBtnText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semiBold,
    color: Colors.textPrimary,
  },
  applyBtn: {
    flex: 1.5,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  applyBtnDisabled: {
    opacity: 0.5,
  },
  applyBtnText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.white,
  },
});

export default React.memo(DateRangePickerModal);

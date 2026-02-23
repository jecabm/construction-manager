import React, { useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { ScreenContainer } from "../../components/layout";
import ScheduleBookingModal from "../../components/calendar/ScheduleBookingModal";
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  BorderRadius,
} from "../../constants";

const SCREEN_WIDTH = Dimensions.get("window").width;
const CALENDAR_PADDING = Spacing.xl;
const DAY_SIZE = Math.floor(
  (SCREEN_WIDTH - CALENDAR_PADDING * 2 - Spacing.lg * 2 - 6 * Spacing.xs) / 7,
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
const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** Get the grid of days for a given month. */
const getMonthGrid = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells: { date: Date; inMonth: boolean }[] = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({
      date: new Date(year, month - 1, daysInPrevMonth - i),
      inMonth: false,
    });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), inMonth: true });
  }
  const remainder = cells.length % 7;
  if (remainder > 0) {
    for (let i = 1; i <= 7 - remainder; i++) {
      cells.push({ date: new Date(year, month + 1, i), inMonth: false });
    }
  }
  return cells;
};

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

/**
 * Smart Calendar screen — schedule and manage your team.
 */
const CalendarScreen: React.FC = () => {
  const today = useMemo(() => new Date(), []);
  const [selectedDate, setSelectedDate] = useState(today);
  const [currentMonth, setCurrentMonth] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });
  const [bookingModalVisible, setBookingModalVisible] = useState(false);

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

  const isToday = isSameDay(selectedDate, today);

  const selectedLabel = `${DAY_NAMES[selectedDate.getDay()]}, ${MONTH_NAMES[selectedDate.getMonth()]} ${selectedDate.getDate()}`;

  const monthLabel = `${MONTH_NAMES[currentMonth.month]} ${currentMonth.year}`;

  return (
    <ScreenContainer>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.iconBox}>
            <MaterialCommunityIcons
              name="calendar-month"
              size={22}
              color={Colors.white}
            />
          </View>
          <Text style={styles.headerLabel}>Smart Calendar</Text>
        </View>

        {/* Hero text */}
        <Text style={styles.heroTitle}>Schedule and manage your team</Text>
        <Text style={styles.heroSubtitle}>
          Keep track of availability and upcoming meetings.
        </Text>

        {/* Schedule Booking button */}
        <TouchableOpacity
          style={styles.bookingBtn}
          activeOpacity={0.85}
          onPress={() => setBookingModalVisible(true)}
        >
          <Feather name="plus" size={20} color={Colors.white} />
          <Text style={styles.bookingBtnText}>Schedule Booking</Text>
        </TouchableOpacity>

        {/* Calendar Card */}
        <View style={styles.calendarCard}>
          {/* Month navigator */}
          <View style={styles.monthNav}>
            <TouchableOpacity onPress={goToPrevMonth} style={styles.arrowBtn}>
              <Feather
                name="chevron-left"
                size={22}
                color={Colors.textPrimary}
              />
            </TouchableOpacity>
            <Text style={styles.monthLabel}>{monthLabel}</Text>
            <TouchableOpacity onPress={goToNextMonth} style={styles.arrowBtn}>
              <Feather
                name="chevron-right"
                size={22}
                color={Colors.textPrimary}
              />
            </TouchableOpacity>
          </View>

          {/* Weekday headers */}
          <View style={styles.weekRow}>
            {WEEK_DAYS.map((d, i) => (
              <View key={i} style={styles.weekDayCell}>
                <Text style={styles.weekDayText}>{d}</Text>
              </View>
            ))}
          </View>

          {/* Day grid */}
          {Array.from({ length: Math.ceil(grid.length / 7) }).map(
            (_, weekIdx) => (
              <View key={weekIdx} style={styles.weekRow}>
                {grid
                  .slice(weekIdx * 7, weekIdx * 7 + 7)
                  .map((cell, dayIdx) => {
                    const isSelected =
                      cell.inMonth && isSameDay(cell.date, selectedDate);
                    const isTodayCell =
                      cell.inMonth && isSameDay(cell.date, today);

                    return (
                      <TouchableOpacity
                        key={dayIdx}
                        style={styles.dayCell}
                        onPress={() =>
                          cell.inMonth && setSelectedDate(cell.date)
                        }
                        activeOpacity={cell.inMonth ? 0.7 : 1}
                      >
                        <View
                          style={[
                            styles.dayInner,
                            isSelected && styles.daySelected,
                          ]}
                        >
                          <Text
                            style={[
                              styles.dayText,
                              !cell.inMonth && styles.dayTextOutside,
                              isSelected && styles.dayTextSelected,
                              isTodayCell && !isSelected && styles.dayTextToday,
                            ]}
                          >
                            {cell.date.getDate()}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
              </View>
            ),
          )}
        </View>

        {/* Selected date section */}
        <View style={styles.selectedDateRow}>
          <Text style={styles.selectedDateLabel}>{selectedLabel}</Text>
          {isToday && <Text style={styles.todayBadge}>Today</Text>}
        </View>

        {/* Empty state */}
        <View style={styles.emptyCard}>
          <View style={styles.emptyIconCircle}>
            <MaterialCommunityIcons
              name="calendar-remove-outline"
              size={32}
              color={Colors.textMuted}
            />
          </View>
          <Text style={styles.emptyTitle}>No bookings scheduled</Text>
          <Text style={styles.emptySubtitle}>
            Tap the button above to add{"\n"}your first appointment for{"\n"}
            today.
          </Text>
        </View>
      </ScrollView>

      {/* Schedule Booking Modal */}
      <ScheduleBookingModal
        visible={bookingModalVisible}
        onClose={() => setBookingModalVisible(false)}
        onCreate={(booking) => {
          // TODO: dispatch booking action
          console.log("New booking:", booking);
          setBookingModalVisible(false);
        }}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: CALENDAR_PADDING,
    paddingBottom: Spacing.massive,
  },

  // Header
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  headerLabel: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.secondary,
  },

  // Hero
  heroTitle: {
    fontSize: FontSize.title,
    fontWeight: FontWeight.extraBold,
    color: Colors.textPrimary,
    lineHeight: 36,
    marginBottom: Spacing.sm,
  },
  heroSubtitle: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    marginBottom: Spacing.xl,
  },

  // Booking button
  bookingBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.xxl,
  },
  bookingBtnText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.white,
  },

  // Calendar card
  calendarCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  monthNav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  monthLabel: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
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
    opacity: 0.3,
  },
  daySelected: {
    backgroundColor: Colors.primary,
  },
  dayTextSelected: {
    color: Colors.white,
    fontWeight: FontWeight.bold,
  },
  dayTextToday: {
    color: Colors.primary,
    fontWeight: FontWeight.bold,
  },

  // Selected date section
  selectedDateRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  selectedDateLabel: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  todayBadge: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },

  // Empty state
  emptyCard: {
    backgroundColor: Colors.primaryLight + "15",
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.primaryLight + "30",
    borderStyle: "dashed",
    paddingVertical: Spacing.xxxl,
    paddingHorizontal: Spacing.xl,
    alignItems: "center",
  },
  emptyIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.borderLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    textAlign: "center",
    lineHeight: 20,
  },
});

export default CalendarScreen;

import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
  Platform,
} from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  BorderRadius,
} from "../../constants";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface ScheduleBookingModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (booking: BookingFormData) => void;
}

export interface BookingFormData {
  subbie: string;
  project: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  notes: string;
}

/* ------------------------------------------------------------------ */
/*  Dummy data (replace with redux selectors later)                    */
/* ------------------------------------------------------------------ */

const SUBBIE_OPTIONS = [
  "John Smith",
  "Maria Garcia",
  "James Wilson",
  "Sarah Johnson",
  "David Brown",
];

const PROJECT_OPTIONS = [
  "Urban Redevelopment",
  "Harbor Bridge Repair",
  "Riverside Apartments",
  "Central Park Extension",
];

/* ------------------------------------------------------------------ */
/*  Inline dropdown picker                                             */
/* ------------------------------------------------------------------ */

interface DropdownFieldProps {
  label: string;
  value: string;
  placeholder: string;
  icon: React.ReactNode;
  onPress: () => void;
}

const DropdownField: React.FC<DropdownFieldProps> = ({
  label,
  value,
  placeholder,
  icon,
  onPress,
}) => (
  <View style={fieldStyles.wrapper}>
    <Text style={fieldStyles.label}>{label}</Text>
    <TouchableOpacity
      style={fieldStyles.field}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon}
      <Text
        style={[fieldStyles.text, !value && fieldStyles.placeholder]}
        numberOfLines={1}
      >
        {value || placeholder}
      </Text>
      <Feather name="chevron-down" size={18} color={Colors.textMuted} />
    </TouchableOpacity>
  </View>
);

const fieldStyles = StyleSheet.create({
  wrapper: { marginBottom: Spacing.lg },
  label: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.textMuted,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: Spacing.sm,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: Spacing.md,
    minHeight: 48,
    gap: Spacing.sm,
  },
  text: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.textPrimary,
  },
  placeholder: {
    color: Colors.inputPlaceholder,
  },
});

/* ------------------------------------------------------------------ */
/*  Date / Time row                                                    */
/* ------------------------------------------------------------------ */

interface DateTimeRowProps {
  label: string;
  dateValue: string;
  timeValue: string;
  onDatePress: () => void;
  onTimePress: () => void;
}

const DateTimeRow: React.FC<DateTimeRowProps> = ({
  label,
  dateValue,
  timeValue,
  onDatePress,
  onTimePress,
}) => (
  <View style={dtStyles.wrapper}>
    <Text style={dtStyles.label}>{label}</Text>
    <View style={dtStyles.row}>
      {/* Date field */}
      <TouchableOpacity
        style={[dtStyles.field, dtStyles.dateField]}
        onPress={onDatePress}
        activeOpacity={0.7}
      >
        <Feather name="calendar" size={16} color={Colors.textMuted} />
        <Text
          style={[dtStyles.text, !dateValue && dtStyles.placeholder]}
          numberOfLines={1}
        >
          {dateValue || "mm/dd/yyyy"}
        </Text>
        <Feather name="calendar" size={14} color={Colors.textMuted} />
      </TouchableOpacity>

      {/* Time field */}
      <TouchableOpacity
        style={[dtStyles.field, dtStyles.timeField]}
        onPress={onTimePress}
        activeOpacity={0.7}
      >
        <View style={dtStyles.timeDot} />
        <Text
          style={[dtStyles.text, !timeValue && dtStyles.placeholder]}
          numberOfLines={1}
        >
          {timeValue || "-:- ---"}
        </Text>
        <Feather name="clock" size={14} color={Colors.textMuted} />
      </TouchableOpacity>
    </View>
  </View>
);

const dtStyles = StyleSheet.create({
  wrapper: { marginBottom: Spacing.lg },
  label: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.textMuted,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: Spacing.sm,
  },
  row: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: Spacing.md,
    minHeight: 48,
    gap: Spacing.xs,
  },
  dateField: {
    flex: 1.2,
  },
  timeField: {
    flex: 1,
  },
  text: {
    flex: 1,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  placeholder: {
    color: Colors.inputPlaceholder,
  },
  timeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
});

/* ------------------------------------------------------------------ */
/*  Simple picker modal (reused for subbie, project, date, time)       */
/* ------------------------------------------------------------------ */

interface ListPickerProps {
  visible: boolean;
  title: string;
  options: string[];
  onSelect: (value: string) => void;
  onClose: () => void;
}

const ListPicker: React.FC<ListPickerProps> = ({
  visible,
  title,
  options,
  onSelect,
  onClose,
}) => (
  <Modal visible={visible} transparent animationType="fade">
    <TouchableOpacity
      style={pickerStyles.overlay}
      activeOpacity={1}
      onPress={onClose}
    >
      <View style={pickerStyles.card}>
        <Text style={pickerStyles.title}>{title}</Text>
        <FlatList
          data={options}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={pickerStyles.option}
              onPress={() => {
                onSelect(item);
                onClose();
              }}
            >
              <Text style={pickerStyles.optionText}>{item}</Text>
            </TouchableOpacity>
          )}
        />
        <TouchableOpacity style={pickerStyles.cancelBtn} onPress={onClose}>
          <Text style={pickerStyles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  </Modal>
);

const pickerStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    paddingHorizontal: Spacing.xxl,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    maxHeight: 350,
    paddingTop: Spacing.lg,
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
  },
  option: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  optionText: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
  },
  cancelBtn: {
    paddingVertical: Spacing.lg,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  cancelText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.textMuted,
  },
});

/* ------------------------------------------------------------------ */
/*  Helpers to build time / date option lists                          */
/* ------------------------------------------------------------------ */

const buildTimeOptions = (): string[] => {
  const times: string[] = [];
  for (let h = 6; h <= 20; h++) {
    const suffix = h < 12 ? "AM" : "PM";
    const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    times.push(`${hour}:00 ${suffix}`);
    times.push(`${hour}:30 ${suffix}`);
  }
  return times;
};

const buildDateOptions = (baseDate: Date): string[] => {
  const opts: string[] = [];
  for (let i = 0; i < 30; i++) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + i);
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    opts.push(`${mm}/${dd}/${d.getFullYear()}`);
  }
  return opts;
};

const TIME_OPTIONS = buildTimeOptions();
const DATE_OPTIONS = buildDateOptions(new Date());

/* ------------------------------------------------------------------ */
/*  Main modal                                                         */
/* ------------------------------------------------------------------ */

const ScheduleBookingModal: React.FC<ScheduleBookingModalProps> = ({
  visible,
  onClose,
  onCreate,
}) => {
  const [subbie, setSubbie] = useState("");
  const [project, setProject] = useState("");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [notes, setNotes] = useState("");

  // Picker state
  const [pickerType, setPickerType] = useState<
    "subbie" | "project" | "startDate" | "startTime" | "endDate" | "endTime" | null
  >(null);

  const openPicker = useCallback(
    (type: typeof pickerType) => setPickerType(type),
    [],
  );
  const closePicker = useCallback(() => setPickerType(null), []);

  const handlePickerSelect = useCallback(
    (value: string) => {
      switch (pickerType) {
        case "subbie":
          setSubbie(value);
          break;
        case "project":
          setProject(value);
          break;
        case "startDate":
          setStartDate(value);
          break;
        case "startTime":
          setStartTime(value);
          break;
        case "endDate":
          setEndDate(value);
          break;
        case "endTime":
          setEndTime(value);
          break;
      }
    },
    [pickerType],
  );

  const getPickerTitle = (): string => {
    switch (pickerType) {
      case "subbie":
        return "Select Subbie";
      case "project":
        return "Select Project";
      case "startDate":
      case "endDate":
        return "Select Date";
      case "startTime":
      case "endTime":
        return "Select Time";
      default:
        return "";
    }
  };

  const getPickerOptions = (): string[] => {
    switch (pickerType) {
      case "subbie":
        return SUBBIE_OPTIONS;
      case "project":
        return PROJECT_OPTIONS;
      case "startDate":
      case "endDate":
        return DATE_OPTIONS;
      case "startTime":
      case "endTime":
        return TIME_OPTIONS;
      default:
        return [];
    }
  };

  const handleCreate = useCallback(() => {
    onCreate({
      subbie,
      project,
      startDate,
      startTime,
      endDate,
      endTime,
      notes,
    });
    // Reset form
    setSubbie("");
    setProject("");
    setStartDate("");
    setStartTime("");
    setEndDate("");
    setEndTime("");
    setNotes("");
  }, [subbie, project, startDate, startTime, endDate, endTime, notes, onCreate]);

  const handleCancel = useCallback(() => {
    setSubbie("");
    setProject("");
    setStartDate("");
    setStartTime("");
    setEndDate("");
    setEndTime("");
    setNotes("");
    onClose();
  }, [onClose]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* Drag handle */}
          <View style={styles.handleBar} />

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Schedule New Booking</Text>
            <TouchableOpacity
              onPress={handleCancel}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Feather name="x" size={22} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.body}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Divider */}
            <View style={styles.divider} />

            {/* Select Subbie */}
            <DropdownField
              label="SELECT SUBBIE"
              value={subbie}
              placeholder="Choose a subbie..."
              icon={
                <MaterialCommunityIcons
                  name="account-hard-hat"
                  size={18}
                  color={Colors.primary}
                />
              }
              onPress={() => openPicker("subbie")}
            />

            {/* Divider */}
            <View style={styles.divider} />

            {/* Select Project */}
            <DropdownField
              label="SELECT PROJECT"
              value={project}
              placeholder="Choose a project..."
              icon={
                <MaterialCommunityIcons
                  name="office-building"
                  size={18}
                  color={Colors.primary}
                />
              }
              onPress={() => openPicker("project")}
            />

            {/* Divider */}
            <View style={styles.divider} />

            {/* Start Date & Time */}
            <DateTimeRow
              label="START DATE & TIME"
              dateValue={startDate}
              timeValue={startTime}
              onDatePress={() => openPicker("startDate")}
              onTimePress={() => openPicker("startTime")}
            />

            {/* End Date & Time */}
            <DateTimeRow
              label="END DATE & TIME"
              dateValue={endDate}
              timeValue={endTime}
              onDatePress={() => openPicker("endDate")}
              onTimePress={() => openPicker("endTime")}
            />

            {/* Divider */}
            <View style={styles.divider} />

            {/* Notes */}
            <View style={styles.notesWrapper}>
              <Text style={styles.notesLabel}>NOTES</Text>
              <TextInput
                style={styles.notesInput}
                placeholder="Add specific instructions or site notes here..."
                placeholderTextColor={Colors.inputPlaceholder}
                value={notes}
                onChangeText={setNotes}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </ScrollView>

          {/* Bottom buttons */}
          <View style={styles.bottomButtons}>
            <TouchableOpacity
              style={styles.createBtn}
              onPress={handleCreate}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons
                name="calendar-check"
                size={20}
                color={Colors.white}
              />
              <Text style={styles.createBtnText}>Create Booking</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={handleCancel}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Picker overlay */}
      <ListPicker
        visible={pickerType !== null}
        title={getPickerTitle()}
        options={getPickerOptions()}
        onSelect={handlePickerSelect}
        onClose={closePicker}
      />
    </Modal>
  );
};

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */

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
    maxHeight: "90%",
    paddingBottom: Platform.OS === "ios" ? Spacing.xxxl : Spacing.xl,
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

  // Body
  body: {
    paddingHorizontal: Spacing.xl,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginBottom: Spacing.lg,
  },

  // Notes
  notesWrapper: {
    marginBottom: Spacing.lg,
  },
  notesLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.textMuted,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: Spacing.sm,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    minHeight: 90,
    fontSize: FontSize.md,
    color: Colors.textPrimary,
    lineHeight: 20,
  },

  // Bottom buttons
  bottomButtons: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    gap: Spacing.sm,
  },
  createBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.sm,
  },
  createBtnText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.white,
  },
  cancelBtn: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cancelBtnText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semiBold,
    color: Colors.textPrimary,
  },
});

export default React.memo(ScheduleBookingModal);

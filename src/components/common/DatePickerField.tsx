import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ViewStyle,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import {
  Colors,
  Spacing,
  BorderRadius,
  FontSize,
  FontWeight,
} from "../../constants";

interface DatePickerFieldProps {
  label: string;
  value: string; // display string DD/MM/YYYY
  onPress: () => void;
  containerStyle?: ViewStyle;
}

/**
 * Date picker trigger field (display only).
 * The actual date picker modal is handled by the parent screen.
 */
const DatePickerField: React.FC<DatePickerFieldProps> = ({
  label,
  value,
  onPress,
  containerStyle,
}) => {
  const isPlaceholder = !value;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={styles.field}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Feather name="calendar" size={18} color={Colors.textMuted} />
        <Text style={[styles.text, isPlaceholder ? styles.placeholder : undefined]}>
          {value || "DD/MM/YYYY"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  label: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.textPrimary,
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
    fontSize: FontSize.md,
    color: Colors.textPrimary,
  },
  placeholder: {
    color: Colors.inputPlaceholder,
  },
});

export default React.memo(DatePickerField);

import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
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

interface SelectFieldProps {
  label: string;
  value: string;
  placeholder: string;
  onPress: () => void;
  containerStyle?: ViewStyle;
}

/**
 * Reusable dropdown/select trigger field.
 * Displays a label + value with a chevron icon.
 */
const SelectField: React.FC<SelectFieldProps> = ({
  label,
  value,
  placeholder,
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
        <Text style={[styles.text, isPlaceholder ? styles.placeholder : undefined]}>
          {value || placeholder}
        </Text>
        <Feather name="chevron-down" size={20} color={Colors.textMuted} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.lg,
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
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: Spacing.md,
    minHeight: 48,
  },
  text: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
    flex: 1,
  },
  placeholder: {
    color: Colors.inputPlaceholder,
  },
});

export default React.memo(SelectField);

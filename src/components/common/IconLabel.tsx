import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";
import { Colors, Spacing, FontSize } from "../../constants";

interface IconLabelProps {
  icon: React.ReactNode;
  text: string;
  style?: ViewStyle;
}

/**
 * Reusable icon + text row.
 * Used for location, date, budget display on project cards.
 */
const IconLabel: React.FC<IconLabelProps> = ({ icon, text, style }) => {
  return (
    <View style={[styles.container, style]}>
      {icon}
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  text: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
});

export default React.memo(IconLabel);

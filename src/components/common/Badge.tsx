import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";
import {
  Colors,
  BorderRadius,
  Spacing,
  FontSize,
  FontWeight,
} from "../../constants";

type BadgeVariant = "orange" | "gray" | "status";

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  backgroundColor?: string;
  textColor?: string;
  style?: ViewStyle;
}

/**
 * Reusable Badge / Tag component.
 * Used for trade tags (PLUMBER, ELECTRICIAN) and status tags (DRAFT, IN PROGRESS).
 */
const Badge: React.FC<BadgeProps> = ({
  label,
  variant = "orange",
  backgroundColor,
  textColor,
  style,
}) => {
  const bgColor =
    backgroundColor ??
    (variant === "orange"
      ? Colors.tagOrangeBackground
      : variant === "gray"
        ? Colors.tagGrayBackground
        : Colors.statusInProgressBackground);

  const txtColor =
    textColor ??
    (variant === "orange"
      ? Colors.tagOrange
      : variant === "gray"
        ? Colors.tagGray
        : Colors.statusInProgress);

  return (
    <View style={[styles.container, { backgroundColor: bgColor }, style]}>
      <Text style={[styles.label, { color: txtColor }]}>{label.toUpperCase()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    alignSelf: "flex-start",
  },
  label: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    letterSpacing: 0.5,
  },
});

export default React.memo(Badge);

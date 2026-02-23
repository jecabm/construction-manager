import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { Colors, BorderRadius, Spacing } from "../../constants";
import { Shadows } from "../../styles/theme";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  /** Optional colored accent bar at top of the card */
  accentColor?: string;
}

/**
 * Reusable Card component with optional accent bar.
 * Provides consistent elevation + border-radius across the app.
 */
const Card: React.FC<CardProps> = ({ children, style, accentColor }) => {
  return (
    <View style={[styles.container, Shadows.small, style]}>
      {accentColor && (
        <View style={[styles.accent, { backgroundColor: accentColor }]} />
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
  },
  accent: {
    height: 6,
    alignSelf: "stretch" as const,
  },
  content: {
    padding: Spacing.lg,
  },
});

export default React.memo(Card);

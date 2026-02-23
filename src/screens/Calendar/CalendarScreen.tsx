import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ScreenContainer } from "../../components/layout";
import { Colors, FontSize, FontWeight, Spacing } from "../../constants";

/**
 * Calendar screen placeholder.
 */
const CalendarScreen: React.FC = () => {
  return (
    <ScreenContainer>
      <View style={styles.container}>
        <Text style={styles.title}>Calendar</Text>
        <Text style={styles.subtitle}>Coming soon</Text>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSize.lg,
    color: Colors.textMuted,
  },
});

export default CalendarScreen;

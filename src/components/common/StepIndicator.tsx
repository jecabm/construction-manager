import React from "react";
import { View, Text, StyleSheet } from "react-native";
import {
  Colors,
  Spacing,
  BorderRadius,
  FontSize,
  FontWeight,
} from "../../constants";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

/**
 * Step progress indicator (e.g. "STEP 1 OF 2 — 50% Complete").
 */
const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  totalSteps,
}) => {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stepText}>
          STEP {currentStep} OF {totalSteps}
        </Text>
        <Text style={styles.percentText}>{percentage}% Complete</Text>
      </View>
      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: `${percentage}%` }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xl,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
  },
  stepText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  percentText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.primary,
  },
  barBackground: {
    height: 4,
    backgroundColor: Colors.progressBackground,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  barFill: {
    height: 4,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
  },
});

export default React.memo(StepIndicator);

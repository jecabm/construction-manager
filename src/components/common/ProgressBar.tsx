import React from "react";
import { View, Text, StyleSheet } from "react-native";
import {
  Colors,
  Spacing,
  BorderRadius,
  FontSize,
  FontWeight,
} from "../../constants";

interface ProgressBarProps {
  /** Current value (e.g. 2 projects) */
  current: number;
  /** Target value (e.g. 5 projects) */
  target: number;
  /** Optional label below the bar */
  label?: string;
  /** Show the two-tone orange+blue style */
  showDualColor?: boolean;
}

/**
 * Reusable ProgressBar used for monthly velocity and step indicators.
 */
const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  target,
  label,
  showDualColor = true,
}) => {
  const percentage = Math.min((current / target) * 100, 100);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label ?? ""}</Text>
        <Text style={styles.counter}>
          {current} / {target}
        </Text>
      </View>
      <View style={styles.barBackground}>
        {showDualColor ? (
          <>
            <View style={[styles.barFillOrange, { width: `${percentage}%` }]} />
            <View
              style={[styles.barFillBlue, { width: `${100 - percentage}%` }]}
            />
          </>
        ) : (
          <View style={[styles.barFillOrange, { width: `${percentage}%` }]} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch" as const,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  label: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.textPrimary,
  },
  counter: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.textPrimary,
  },
  barBackground: {
    height: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.progressBackground,
    flexDirection: "row",
    overflow: "hidden",
  },
  barFillOrange: {
    height: 8,
    backgroundColor: Colors.progressOrange,
    borderRadius: BorderRadius.full,
  },
  barFillBlue: {
    height: 8,
    backgroundColor: Colors.progressBlue,
  },
});

export default React.memo(ProgressBar);

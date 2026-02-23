import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import Card from "../common/Card";
import ProgressBar from "../common/ProgressBar";
import Button from "../common/Button";
import {
  Colors,
  Spacing,
  FontSize,
  FontWeight,
  BorderRadius,
} from "../../constants";

interface ProjectSetupBannerProps {
  stepsCompleted: number;
  totalSteps: number;
  onFinishSetup: () => void;
}

/**
 * "Complete your project setup" banner.
 */
const ProjectSetupBanner: React.FC<ProjectSetupBannerProps> = ({
  stepsCompleted,
  totalSteps,
  onFinishSetup,
}) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Feather name="alert-circle" size={20} color={Colors.white} />
            <Text style={styles.headerText}>Complete your project setup</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {stepsCompleted} / {totalSteps} steps
            </Text>
          </View>
        </View>

        {/* Mini progress bar */}
        <View style={styles.barBackground}>
          <View
            style={[
              styles.barFill,
              { width: `${(stepsCompleted / totalSteps) * 100}%` },
            ]}
          />
        </View>

        <TouchableOpacity style={styles.finishButton} onPress={onFinishSetup}>
          <Text style={styles.finishText}>FINISH SETUP NOW</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  container: {
    backgroundColor: Colors.secondary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    flex: 1,
  },
  headerText: {
    color: Colors.white,
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  badgeText: {
    color: Colors.white,
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
  },
  barBackground: {
    height: 4,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
    overflow: "hidden",
  },
  barFill: {
    height: 4,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
  },
  finishButton: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    alignItems: "center",
  },
  finishText: {
    color: Colors.primary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
  },
});

export default React.memo(ProjectSetupBanner);

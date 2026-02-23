import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import Card from "../common/Card";
import ProgressBar from "../common/ProgressBar";
import { Colors, Spacing, FontSize, FontWeight } from "../../constants";

interface MonthlyVelocityProps {
  current: number;
  target: number;
}

/**
 * Monthly velocity card showing projects created this month.
 */
const MonthlyVelocity: React.FC<MonthlyVelocityProps> = ({
  current,
  target,
}) => {
  const isOnTrack = current >= Math.floor(target / 2);

  return (
    <View style={styles.wrapper}>
      <Card>
        <ProgressBar
          current={current}
          target={target}
          label="Projects this month"
          showDualColor
        />
        <View style={styles.velocityRow}>
          <Feather
            name="trending-up"
            size={16}
            color={isOnTrack ? Colors.success : Colors.warning}
          />
          <Text style={styles.velocityText}>
            Monthly Velocity is {isOnTrack ? "on track" : "behind"}
          </Text>
        </View>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  velocityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  velocityText: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
});

export default React.memo(MonthlyVelocity);

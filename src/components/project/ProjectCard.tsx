import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { IProject } from "../../interfaces";
import {
  ProjectStatus,
  ProjectStatusLabels,
  Colors,
  Spacing,
  FontSize,
  FontWeight,
  BorderRadius,
} from "../../constants";
import Card from "../common/Card";
import Badge from "../common/Badge";
import Button from "../common/Button";
import IconLabel from "../common/IconLabel";
import { formatDateRange, formatCurrency } from "../../utils/formatters";
import { getStatusColors } from "../../utils/statusHelper";

interface ProjectCardProps {
  project: IProject;
  onPress?: () => void;
  onAddProgress?: () => void;
}

/**
 * Project card matching the design mockup.
 * Shows title, location, dates, budget, trade badges, and status.
 */
const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onPress,
  onAddProgress,
}) => {
  const statusColors = getStatusColors(project.status);
  const accentColor =
    project.status === ProjectStatus.IN_PROGRESS
      ? Colors.primary
      : project.status === ProjectStatus.DRAFT
        ? Colors.statusDraft
        : Colors.primary;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
      <Card accentColor={accentColor} style={styles.card}>
        {/* Status badge – top right */}
        <View style={styles.statusRow}>
          <View style={{ flex: 1 }} />
          <Badge
            label={ProjectStatusLabels[project.status]}
            backgroundColor={statusColors.background}
            textColor={statusColors.text}
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>{project.title}</Text>

        {/* Location */}
        <IconLabel
          icon={<Feather name="map-pin" size={16} color={Colors.textMuted} />}
          text={project.location}
        />

        {/* Date range */}
        <IconLabel
          icon={<Feather name="calendar" size={16} color={Colors.textMuted} />}
          text={formatDateRange(project.startDate, project.endDate)}
        />

        {/* Budget */}
        <IconLabel
          icon={<Feather name="briefcase" size={16} color={Colors.textMuted} />}
          text={`${formatCurrency(project.budget)} Budget`}
        />

        {/* Trade badges */}
        <View style={styles.tradesRow}>
          {project.trades.map((trade) => (
            <Badge key={trade.id} label={trade.trade} variant="orange" />
          ))}
          {project.trades.length === 0 && (
            <Badge label="Trades Required" variant="gray" />
          )}
        </View>

        {/* Action button */}
        <Button
          title="Add Progress"
          onPress={onAddProgress ?? (() => {})}
          variant="primary"
          size="md"
          fullWidth
          style={styles.actionButton}
        />
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.lg,
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  tradesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  actionButton: {
    marginTop: Spacing.lg,
  },
});

export default React.memo(ProjectCard);

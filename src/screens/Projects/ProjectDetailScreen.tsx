import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useSelector } from "react-redux";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { ScreenContainer } from "../../components/layout";
import { Badge, IconLabel, Card, ProgressBar } from "../../components/common";
import { selectProjectById } from "../../store/slices/project";
import { RootStackParamList, RootStackNavigationProp } from "../../interfaces";
import {
  ProjectStatusLabels,
  Colors,
  Spacing,
  FontSize,
  FontWeight,
} from "../../constants";
import { formatDateRange, formatCurrency, getStatusColors } from "../../utils";

type ProjectDetailRouteProp = RouteProp<RootStackParamList, "ProjectDetail">;

/**
 * Project detail screen showing all project information.
 */
const ProjectDetailScreen: React.FC = () => {
  const navigation = useNavigation<RootStackNavigationProp>();
  const { params } = useRoute<ProjectDetailRouteProp>();
  const project = useSelector(selectProjectById(params.projectId));

  if (!project) {
    return (
      <ScreenContainer>
        <View style={styles.centered}>
          <Text style={styles.notFound}>Project not found</Text>
        </View>
      </ScreenContainer>
    );
  }

  const statusColors = getStatusColors(project.status);

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Project Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Status badge */}
        <Badge
          label={ProjectStatusLabels[project.status]}
          backgroundColor={statusColors.background}
          textColor={statusColors.text}
          style={styles.statusBadge}
        />

        {/* Title */}
        <Text style={styles.title}>{project.title}</Text>

        {/* Info rows */}
        <Card style={styles.infoCard}>
          <IconLabel
            icon={<Feather name="map-pin" size={18} color={Colors.textMuted} />}
            text={project.location}
          />
          <IconLabel
            icon={
              <Feather name="calendar" size={18} color={Colors.textMuted} />
            }
            text={formatDateRange(project.startDate, project.endDate)}
          />
          <IconLabel
            icon={
              <Feather name="briefcase" size={18} color={Colors.textMuted} />
            }
            text={`${formatCurrency(project.budget)} Budget`}
          />
        </Card>

        {/* Progress */}
        <Card style={styles.infoCard}>
          <ProgressBar
            current={project.progress}
            target={100}
            label="Progress"
            showDualColor={false}
          />
        </Card>

        {/* Trades */}
        <Text style={styles.sectionTitle}>Trade Requirements</Text>
        <View style={styles.tradesRow}>
          {project.trades.map((trade) => (
            <Badge key={trade.id} label={trade.trade} variant="orange" />
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.massive,
  },
  statusBadge: {
    alignSelf: "flex-end",
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  infoCard: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.semiBold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  tradesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  notFound: {
    fontSize: FontSize.lg,
    color: Colors.textMuted,
  },
});

export default ProjectDetailScreen;

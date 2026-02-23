import React, { useEffect, useCallback } from "react";
import { View, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { ScreenContainer } from "../../components/layout";
import {
  ProjectHeader,
  MonthlyVelocity,
  ProjectList,
} from "../../components/project";
import { TabFilter } from "../../components/common";
import {
  projectActions,
  selectFilteredProjects,
  selectActiveFilter,
  selectProjectLoading,
  selectMonthlyVelocity,
} from "../../store/slices/project";
import { ProjectStatus, ProjectStatusLabels, Spacing } from "../../constants";
import { RootStackNavigationProp } from "../../interfaces";

const FILTER_TABS: { key: ProjectStatus | "ALL"; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: ProjectStatus.DRAFT, label: ProjectStatusLabels[ProjectStatus.DRAFT] },
  { key: ProjectStatus.OPEN, label: ProjectStatusLabels[ProjectStatus.OPEN] },
  {
    key: ProjectStatus.IN_PROGRESS,
    label: ProjectStatusLabels[ProjectStatus.IN_PROGRESS],
  },
];

/**
 * Main projects listing screen.
 * Follows SRP: orchestrates layout, delegates data to Redux and rendering to child components.
 */
const ProjectsScreen: React.FC = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<RootStackNavigationProp>();

  const projects = useSelector(selectFilteredProjects);
  const activeFilter = useSelector(selectActiveFilter);
  const isLoading = useSelector(selectProjectLoading);
  const velocity = useSelector(selectMonthlyVelocity);

  useEffect(() => {
    dispatch(projectActions.fetchProjectsRequest());
  }, [dispatch]);

  const handleCreatePress = useCallback(() => {
    navigation.navigate("CreateProject");
  }, [navigation]);

  const handleFilterChange = useCallback(
    (filter: ProjectStatus | "ALL") => {
      dispatch(projectActions.setActiveFilter(filter));
    },
    [dispatch],
  );

  const handleProjectPress = useCallback(
    (projectId: string) => {
      navigation.navigate("ProjectDetail", { projectId });
    },
    [navigation],
  );

  const handleAddProgress = useCallback((_projectId: string) => {
    // TODO: navigate to progress screen
  }, []);

  return (
    <ScreenContainer>
      <ProjectHeader onCreatePress={handleCreatePress} />
      <MonthlyVelocity current={velocity.current} target={velocity.target} />

      <TabFilter
        tabs={FILTER_TABS}
        activeTab={activeFilter}
        onTabChange={handleFilterChange}
      />

      <View style={styles.listContainer}>
        <ProjectList
          projects={projects}
          isLoading={isLoading}
          onProjectPress={handleProjectPress}
          onAddProgress={handleAddProgress}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
    marginTop: Spacing.lg,
  },
});

export default ProjectsScreen;

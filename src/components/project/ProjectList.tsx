import React from "react";
import {
  FlatList,
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
} from "react-native";
import { IProject } from "../../interfaces";
import ProjectCard from "./ProjectCard";
import { Colors, Spacing, FontSize } from "../../constants";

interface ProjectListProps {
  projects: IProject[];
  isLoading: boolean;
  onProjectPress: (projectId: string) => void;
  onAddProgress: (projectId: string) => void;
}

/**
 * Renders the scrollable list of ProjectCards.
 */
const ProjectList: React.FC<ProjectListProps> = ({
  projects,
  isLoading,
  onProjectPress,
  onAddProgress,
}) => {
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (projects.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>No projects found</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={projects}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ProjectCard
          project={item}
          onPress={() => onProjectPress(item.id)}
          onAddProgress={() => onAddProgress(item.id)}
        />
      )}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.huge,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: Spacing.massive,
  },
  emptyText: {
    fontSize: FontSize.lg,
    color: Colors.textMuted,
  },
});

export default React.memo(ProjectList);

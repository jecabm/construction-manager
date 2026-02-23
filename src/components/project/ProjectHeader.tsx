import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors, Spacing, FontSize, FontWeight } from "../../constants";
import Button from "../common/Button";

interface ProjectHeaderProps {
  onCreatePress: () => void;
}

/**
 * "My Projects" header with the "+ Create Project" button.
 */
const ProjectHeader: React.FC<ProjectHeaderProps> = ({ onCreatePress }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Projects</Text>
      <Button
        title="Create Project"
        onPress={onCreatePress}
        variant="primary"
        size="sm"
        icon={<Feather name="plus" size={16} color={Colors.white} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
});

export default React.memo(ProjectHeader);

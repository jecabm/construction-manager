import React, { useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { ScreenContainer } from "../../components/layout";
import { ProjectForm } from "../../components/project";
import { projectActions } from "../../store/slices/project";
import {
  ICreateProjectRequest,
  RootStackNavigationProp,
} from "../../interfaces";
import { Colors, Spacing, FontSize, FontWeight } from "../../constants";

/**
 * Create New Project screen with multi-step form.
 */
const CreateProjectScreen: React.FC = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<RootStackNavigationProp>();

  const handleSubmit = useCallback(
    (data: ICreateProjectRequest) => {
      dispatch(projectActions.createProjectRequest({ request: data }));
      navigation.goBack();
    },
    [dispatch, navigation],
  );

  const handleCancel = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={handleCancel}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Feather name="arrow-left" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create New Project</Text>
        <TouchableOpacity
          onPress={handleCancel}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Feather name="x" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Form */}
      <View style={styles.formWrapper}>
        <ProjectForm onSubmit={handleSubmit} onCancel={handleCancel} />
      </View>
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
  formWrapper: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
});

export default CreateProjectScreen;

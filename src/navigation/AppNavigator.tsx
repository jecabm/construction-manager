import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import BottomTabNavigator from "./BottomTabNavigator";
import { CreateProjectScreen, ProjectDetailScreen } from "../screens/Projects";
import { RootStackParamList } from "../interfaces";

const Stack = createStackNavigator<RootStackParamList>();

/**
 * Root navigator: combines the bottom tabs with modal/push screens.
 */
const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen
          name="CreateProject"
          component={CreateProjectScreen}
          options={{ presentation: "modal" }}
        />
        <Stack.Screen
          name="ProjectDetail"
          component={ProjectDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

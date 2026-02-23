import React from "react";
import { StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { ProjectsScreen } from "../screens/Projects";
import { CalendarScreen } from "../screens/Calendar";
import { ProfileScreen } from "../screens/Profile";
import { SettingsScreen } from "../screens/Settings";
import { BottomTabParamList } from "../interfaces";
import { Colors, FontSize } from "../constants";

const Tab = createBottomTabNavigator<BottomTabParamList>();

const TAB_ICON: Record<
  keyof BottomTabParamList,
  keyof typeof Feather.glyphMap
> = {
  Projects: "layers",
  Calendar: "calendar",
  Profile: "users",
  Settings: "settings",
};

/**
 * Bottom tab navigator matching the design (Projects, Calendar, Profile, Settings).
 */
const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      detachInactiveScreens={false}
      screenOptions={({ route }) => ({
        headerShown: false,
        lazy: false,
        freezeOnBlur: false,
        tabBarIcon: ({ color, size }) => (
          <Feather name={TAB_ICON[route.name]} size={size} color={color} />
        ),
        tabBarActiveTintColor: Colors.tabActive,
        tabBarInactiveTintColor: Colors.tabInactive,
        tabBarLabelStyle: tabStyles.label,
        tabBarStyle: tabStyles.bar,
      })}
    >
      <Tab.Screen name="Projects" component={ProjectsScreen} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

const tabStyles = StyleSheet.create({
  label: {
    fontSize: FontSize.xs,
    fontWeight: "600",
  },
  bar: {
    backgroundColor: Colors.white,
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    height: 70,
    paddingBottom: 10,
    paddingTop: 8,
  },
});

export default BottomTabNavigator;

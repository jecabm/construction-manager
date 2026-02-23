import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

/**
 * Root-level stack param list.
 */
export type RootStackParamList = {
  MainTabs: undefined;
  CreateProject: undefined;
  ProjectDetail: { projectId: string };
};

/**
 * Bottom tab param list.
 */
export type BottomTabParamList = {
  Projects: undefined;
  Calendar: undefined;
  Profile: undefined;
  Settings: undefined;
};

export type RootStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;
export type BottomTabNavProp = BottomTabNavigationProp<BottomTabParamList>;

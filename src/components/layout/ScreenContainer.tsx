import React from "react";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../constants";

interface ScreenContainerProps {
  children: React.ReactNode;
  safeArea?: boolean;
}

/**
 * Wrapper that provides consistent background and safe area insets.
 */
const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  safeArea = true,
}) => {
  const Wrapper = safeArea ? SafeAreaView : View;
  return <Wrapper style={styles.container}>{children}</Wrapper>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

export default React.memo(ScreenContainer);

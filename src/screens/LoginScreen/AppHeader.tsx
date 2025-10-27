import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, useTheme } from "react-native-paper";

interface AppHeaderProps {
  title: string;
  subtitle: string;
  showIcon?: boolean;
}

export function AppHeader({
  title,
  subtitle,
  showIcon = true,
}: AppHeaderProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {showIcon && (
        <Text
          variant="displayMedium"
          style={[styles.icon, { color: theme.colors.primary }]}
        >
          🍺
        </Text>
      )}
      <Text variant="headlineLarge" style={styles.title}>
        {title}
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        {subtitle}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 40,
  },
  icon: {
    fontSize: 50,
    marginBottom: 10,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    opacity: 0.7,
  },
});

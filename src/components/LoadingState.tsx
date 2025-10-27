import React from "react";
import { View, ActivityIndicator } from "react-native";
import { Text, useTheme } from "react-native-paper";

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = "Loading...",
}) => {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <Text variant="bodyLarge" style={{ marginTop: 16, opacity: 0.7 }}>
        {message}
      </Text>
    </View>
  );
};

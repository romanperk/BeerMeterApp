import React from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";

interface ErrorStateProps {
  title?: string;
  message?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "Error",
  message = "Something went wrong. Please try again later.",
}) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text
        variant="titleLarge"
        style={{ color: "#d32f2f", marginBottom: 8, textAlign: "center" }}
      >
        {title}
      </Text>
      <Text variant="bodyMedium" style={{ opacity: 0.7, textAlign: "center" }}>
        {message}
      </Text>
    </View>
  );
};

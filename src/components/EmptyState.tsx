import React from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";

interface EmptyStateProps {
  title: string;
  message?: string;
  icon?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message,
  icon,
  action,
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
      {icon && (
        <Text variant="displayLarge" style={{ marginBottom: 16, opacity: 0.5 }}>
          {icon}
        </Text>
      )}
      <Text
        variant="titleLarge"
        style={{ marginBottom: 8, textAlign: "center" }}
      >
        {title}
      </Text>
      {message && (
        <Text
          variant="bodyMedium"
          style={{ opacity: 0.7, textAlign: "center", marginBottom: 24 }}
        >
          {message}
        </Text>
      )}
      {action && <View style={{ marginTop: 16 }}>{action}</View>}
    </View>
  );
};

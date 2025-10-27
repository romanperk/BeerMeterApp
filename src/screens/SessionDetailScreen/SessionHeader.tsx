import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";

interface SessionHeaderProps {
  placeName: string;
  createdAt: string;
  type?: string | null;
}

export function SessionHeader({
  placeName,
  createdAt,
  type,
}: SessionHeaderProps) {
  return (
    <View style={{ backgroundColor: "#fff", padding: 20, paddingTop: 24 }}>
      <View style={styles.locationHeader}>
        <Text variant="headlineLarge" style={{ fontWeight: "bold", flex: 1 }}>
          {placeName || "Unnamed Place"}
        </Text>
      </View>
      <Text variant="bodyLarge" style={{ opacity: 0.7 }}>
        {new Date(createdAt).toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })}
      </Text>
      {type && (
        <Text variant="bodyMedium" style={{ opacity: 0.7, marginTop: 4 }}>
          Type: {type}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  locationHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
});

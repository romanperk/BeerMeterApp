import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Card, useTheme } from "react-native-paper";

interface QuickStatsCardProps {
  totalLists: number;
  uniquePlaces: number;
}

export function QuickStatsCard({
  totalLists,
  uniquePlaces,
}: QuickStatsCardProps) {
  const theme = useTheme();

  return (
    <Card style={styles.statsCard}>
      <Card.Content>
        <Text
          variant="titleMedium"
          style={{ fontWeight: "bold", marginBottom: 16 }}
        >
          📊 Quick Stats
        </Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text
              variant="headlineMedium"
              style={{ color: theme.colors.primary, fontWeight: "bold" }}
            >
              {totalLists}
            </Text>
            <Text
              variant="bodySmall"
              style={{ opacity: 0.7, marginTop: 8, textAlign: "center" }}
            >
              Total Sessions
            </Text>
          </View>
          <View style={{ width: 1, backgroundColor: "#e0e0e0" }} />
          <View style={styles.statItem}>
            <Text
              variant="headlineMedium"
              style={{ color: theme.colors.secondary, fontWeight: "bold" }}
            >
              {uniquePlaces}
            </Text>
            <Text
              variant="bodySmall"
              style={{ opacity: 0.7, marginTop: 8, textAlign: "center" }}
            >
              Unique Places
            </Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  statsCard: {
    margin: 16,
    marginBottom: 8,
    elevation: 4,
    borderRadius: 20,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
});

import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Card, useTheme } from "react-native-paper";

interface StatItem {
  label: string;
  value: string;
}

interface StatsCardProps {
  stats: StatItem[];
}

export function StatsCard({ stats }: StatsCardProps) {
  const theme = useTheme();

  return (
    <Card style={styles.statsCard}>
      <Card.Content>
        <View style={styles.statsRow}>
          {stats.map((stat, index) => (
            <React.Fragment key={stat.label}>
              <View style={styles.statItem}>
                <Text
                  variant="headlineSmall"
                  style={{
                    fontWeight: "bold",
                    marginBottom: 4,
                    color: theme.colors.primary,
                  }}
                >
                  {stat.value}
                </Text>
                <Text variant="bodyMedium" style={{ opacity: 0.7 }}>
                  {stat.label}
                </Text>
              </View>
              {index < stats.length - 1 && (
                <View style={{ width: 1, backgroundColor: "#e0e0e0" }} />
              )}
            </React.Fragment>
          ))}
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  statsCard: {
    margin: 16,
    marginBottom: 8,
    elevation: 2,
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

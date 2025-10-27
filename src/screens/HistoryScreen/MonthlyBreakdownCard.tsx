import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Card, Divider, useTheme } from "react-native-paper";
import type { IList } from "../../types";

interface MonthlyData {
  month: string;
  count: number;
  lists: IList[];
}

interface MonthlyBreakdownCardProps {
  monthlyData: MonthlyData[];
}

export function MonthlyBreakdownCard({
  monthlyData,
}: MonthlyBreakdownCardProps) {
  const theme = useTheme();

  if (monthlyData.length === 0) return null;

  const maxCount = Math.max(...monthlyData.map((m) => m.count));

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text
          variant="titleMedium"
          style={{ fontWeight: "bold", marginBottom: 16 }}
        >
          📅 Monthly Breakdown
        </Text>
        {monthlyData.map((monthData, index) => (
          <View key={monthData.month}>
            {index > 0 && <Divider style={{ marginVertical: 12 }} />}
            <View style={styles.monthItem}>
              <View>
                <Text
                  variant="bodyLarge"
                  style={{ fontWeight: "600", marginBottom: 4 }}
                >
                  {monthData.month}
                </Text>
                <Text variant="bodySmall" style={{ opacity: 0.6 }}>
                  {monthData.count}{" "}
                  {monthData.count === 1 ? "session" : "sessions"}
                </Text>
              </View>
              <View style={styles.monthBar}>
                <View
                  style={[
                    styles.monthBarFill,
                    {
                      width: `${(monthData.count / maxCount) * 100}%`,
                      backgroundColor: theme.colors.primary,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        ))}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 16,
    marginTop: 8,
    marginBottom: 8,
    elevation: 2,
    borderRadius: 20,
  },
  monthItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  monthBar: {
    flex: 1,
    height: 8,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    marginLeft: 16,
    overflow: "hidden",
  },
  monthBarFill: {
    height: "100%",
    borderRadius: 4,
  },
});

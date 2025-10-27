import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Card, Chip, Divider, useTheme } from "react-native-paper";

interface LocationStats {
  place: string;
  count: number;
  lastVisit: string;
}

interface TopLocationsCardProps {
  locations: LocationStats[];
}

export function TopLocationsCard({ locations }: TopLocationsCardProps) {
  const theme = useTheme();

  if (locations.length === 0) return null;

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text
          variant="titleMedium"
          style={{ fontWeight: "bold", marginBottom: 16 }}
        >
          🏆 Top Locations
        </Text>
        {locations.map((location, index) => (
          <View key={location.place}>
            {index > 0 && <Divider style={{ marginVertical: 12 }} />}
            <View style={styles.locationItem}>
              <View style={styles.locationLeft}>
                <Text variant="bodyLarge" style={{ fontSize: 24 }}>
                  {index === 0
                    ? "🥇"
                    : index === 1
                    ? "🥈"
                    : index === 2
                    ? "🥉"
                    : "📍"}
                </Text>
                <View>
                  <Text variant="bodyLarge" style={{ fontWeight: "600" }}>
                    {location.place}
                  </Text>
                  <Text
                    variant="bodySmall"
                    style={{ opacity: 0.6, marginTop: 2 }}
                  >
                    Last visit:{" "}
                    {new Date(location.lastVisit).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </Text>
                </View>
              </View>
              <Chip
                mode="flat"
                style={[
                  { backgroundColor: "#f0f0f0" },
                  index === 0 && {
                    backgroundColor: theme.colors.primaryContainer,
                  },
                ]}
                textStyle={
                  index === 0
                    ? {
                        color: "white",
                        fontWeight: "bold",
                      }
                    : {}
                }
              >
                {location.count} {location.count === 1 ? "visit" : "visits"}
              </Chip>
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
  locationItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  locationLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
});

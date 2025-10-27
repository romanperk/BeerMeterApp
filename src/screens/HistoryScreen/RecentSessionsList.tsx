import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Searchbar, Card, Chip, useTheme } from "react-native-paper";
import { CustomCard } from "../../components";
import type { IList } from "../../types";

interface RecentSessionsListProps {
  lists: IList[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onItemPress: (listId: string) => void;
}

export function RecentSessionsList({
  lists,
  searchQuery,
  onSearchChange,
  onItemPress,
}: RecentSessionsListProps) {
  const theme = useTheme();

  const renderListItem = (item: IList) => (
    <CustomCard
      key={item.listId}
      onPress={() => onItemPress(item.listId!)}
      style={styles.listCard}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <View style={{ flex: 1, marginRight: 12 }}>
          <Text variant="titleMedium" style={{ fontWeight: "600" }}>
            🍺 {item.place || "Unnamed Place"}
          </Text>
          <Text variant="bodySmall" style={{ opacity: 0.7, marginTop: 4 }}>
            {new Date(item.createdAt!).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </View>
        <Chip
          icon="tag"
          mode="flat"
          style={{ alignSelf: "flex-start", backgroundColor: "white" }}
          textStyle={{ color: theme.colors.primary }}
        >
          {item.type || "Beer"}
        </Chip>
      </View>
    </CustomCard>
  );

  return (
    <View style={{ marginTop: 8 }}>
      <Text
        variant="titleMedium"
        style={{
          fontWeight: "bold",
          paddingHorizontal: 16,
          marginBottom: 12,
        }}
      >
        🕒 Recent Sessions
      </Text>

      <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
        <Searchbar
          placeholder="Search by location..."
          onChangeText={onSearchChange}
          value={searchQuery}
          style={{ elevation: 2 }}
        />
      </View>

      {lists.map((list) => renderListItem(list))}

      {lists.length === 0 && (
        <Card style={styles.card}>
          <Card.Content>
            <Text
              variant="bodyMedium"
              style={{ textAlign: "center", opacity: 0.6 }}
            >
              No sessions found
            </Text>
          </Card.Content>
        </Card>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  listCard: {
    marginHorizontal: 16,
    marginBottom: 8,
  },
  card: {
    margin: 16,
    marginTop: 8,
    marginBottom: 8,
    elevation: 2,
    borderRadius: 20,
  },
});

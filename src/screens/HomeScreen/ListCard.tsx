import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { CustomCard } from "../../components";
import type { IList } from "../../types";

interface ListCardProps {
  item: IList;
  onPress: (listId: string) => void;
  placeCounts: Record<string, number>;
}

export function ListCard({ item, onPress, placeCounts }: ListCardProps) {
  // Helper function to get relative time
  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) {
      const hours = date.getHours();
      const minutes = date.getMinutes();
      return `Today at ${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}`;
    }
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 14) return "Last week";

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  // Helper function to get time period
  const getTimePeriod = (dateString: string) => {
    const date = new Date(dateString);
    const hours = date.getHours();

    if (hours >= 5 && hours < 12) return "Morning";
    if (hours >= 12 && hours < 17) return "Afternoon";
    if (hours >= 17 && hours < 21) return "Evening";
    return "Night";
  };

  // Helper function to get weekday name
  const getWeekday = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { weekday: "long" });
  };

  // Helper function to check if it's weekend
  const isWeekend = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDay();
    return day === 0 || day === 6 || day === 5;
  };

  // Helper function to get chip color based on drink type
  const getChipColor = (type: string | null | undefined) => {
    const drinkType = type?.toLowerCase() || "beer";

    if (drinkType.includes("beer")) return { bg: "#fff3e0", text: "#e65100" };
    if (drinkType.includes("wine")) return { bg: "#fce4ec", text: "#c2185b" };
    if (drinkType.includes("whiskey") || drinkType.includes("whisky"))
      return { bg: "#efebe9", text: "#5d4037" };
    if (drinkType.includes("cocktail"))
      return { bg: "#f3e5f5", text: "#7b1fa2" };
    if (drinkType.includes("vodka")) return { bg: "#e3f2fd", text: "#1976d2" };
    if (drinkType.includes("rum")) return { bg: "#fff8e1", text: "#f57c00" };
    if (drinkType.includes("gin")) return { bg: "#e8f5e9", text: "#388e3c" };

    return { bg: "#e8f5e9", text: "#2e7d32" }; // default
  };

  const relativeTime = getRelativeTime(item.createdAt!);
  const timePeriod = getTimePeriod(item.createdAt!);
  const weekday = getWeekday(item.createdAt!);
  const isWeekendSession = isWeekend(item.createdAt!);
  const chipColors = getChipColor(item.type);
  const isFavoriteSpot = placeCounts[item.place || "Unknown"] >= 3;
  const isNew =
    new Date().getTime() - new Date(item.createdAt!).getTime() <
    24 * 60 * 60 * 1000;

  return (
    <View style={styles.cardWrapper}>
      <CustomCard
        onPress={() => onPress(item.listId!)}
        style={styles.compactCard}
      >
        {isNew && (
          <View style={styles.newBadge}>
            <Text variant="labelSmall" style={styles.newBadgeText}>
              NEW
            </Text>
          </View>
        )}

        <Text
          variant="titleMedium"
          style={styles.locationName}
          numberOfLines={2}
        >
          {item.place || "Unnamed"}
          {isFavoriteSpot && " ⭐"}
        </Text>

        <View style={styles.timeInfo}>
          <Text
            variant="bodySmall"
            style={styles.relativeTime}
            numberOfLines={1}
          >
            {relativeTime}
          </Text>
          <Text variant="bodySmall" style={styles.weekday} numberOfLines={1}>
            {weekday}
          </Text>
          <Text variant="bodySmall" style={styles.timePeriod}>
            {timePeriod} {isWeekendSession && "• Weekend"}
          </Text>
        </View>

        <View style={[styles.typeChip, { backgroundColor: chipColors.bg }]}>
          <Text
            variant="bodySmall"
            style={[styles.typeText, { color: chipColors.text }]}
          >
            {item.type || "Beer"}
          </Text>
        </View>
      </CustomCard>
    </View>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    flex: 1,
    maxWidth: "48%",
  },
  compactCard: {
    minHeight: 150,
    padding: 4,
    position: "relative",
  },
  newBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#ff5722",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    zIndex: 1,
  },
  newBadgeText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  locationName: {
    fontWeight: "bold",
    marginBottom: 8,
    lineHeight: 20,
    color: "#000",
    paddingRight: 40,
  },
  timeInfo: {
    marginBottom: 8,
  },
  relativeTime: {
    color: "#000",
    fontWeight: "600",
    marginBottom: 2,
  },
  weekday: {
    color: "#444",
    fontSize: 11,
    marginBottom: 2,
  },
  timePeriod: {
    opacity: 0.6,
    color: "#000",
    fontSize: 11,
  },
  typeChip: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginTop: 4,
  },
  typeText: {
    fontSize: 11,
    fontWeight: "600",
  },
});

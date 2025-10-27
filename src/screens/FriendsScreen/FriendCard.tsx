import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Card, Avatar, Button, Chip, useTheme } from "react-native-paper";

export interface Friend {
  id: string;
  name: string;
  email: string;
  totalLists: number;
  status: "online" | "offline";
}

interface FriendCardProps {
  friend: Friend;
  onInvite: (friendId: string) => void;
}

export function FriendCard({ friend, onInvite }: FriendCardProps) {
  const theme = useTheme();

  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Card style={{ marginBottom: 12, elevation: 2, borderRadius: 20 }}>
      <Card.Content>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View style={{ position: "relative", marginRight: 12 }}>
            <Avatar.Text
              size={50}
              label={getInitials(friend.name)}
              style={{ backgroundColor: theme.colors.primary }}
            />
            {friend.status === "online" && (
              <View style={styles.onlineIndicator} />
            )}
          </View>

          <View style={{ flex: 1 }}>
            <Text
              variant="titleMedium"
              style={{ fontWeight: "bold", marginBottom: 2 }}
            >
              {friend.name}
            </Text>
            <Text variant="bodySmall" style={{ opacity: 0.7, marginBottom: 6 }}>
              {friend.email}
            </Text>
            <Chip
              icon="glass-mug-variant"
              mode="flat"
              style={{ alignSelf: "flex-start", backgroundColor: "#f0f0f0" }}
            >
              {friend.totalLists} lists together
            </Chip>
          </View>

          <View style={{ marginLeft: 8 }}>
            <Button mode="outlined" onPress={() => onInvite(friend.id)}>
              Invite
            </Button>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4caf50",
    borderWidth: 2,
    borderColor: "#fff",
  },
});

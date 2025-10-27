import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Card, Button } from "react-native-paper";

interface InviteCardProps {
  onInvite: () => void;
}

export function InviteCard({ onInvite }: InviteCardProps) {
  return (
    <Card style={styles.inviteCard}>
      <Card.Content>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View>
            <Text
              variant="titleMedium"
              style={{ fontWeight: "bold", marginBottom: 4 }}
            >
              Invite Friends
            </Text>
            <Text variant="bodyMedium" style={{ opacity: 0.7 }}>
              Share lists and split bills
            </Text>
          </View>
          <Button mode="contained" icon="account-plus" onPress={onInvite}>
            Invite
          </Button>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  inviteCard: {
    marginHorizontal: 16,
    marginBottom: 8,
    elevation: 2,
    backgroundColor: "#e8f5e9",
    borderRadius: 12,
    overflow: "hidden",
  },
});

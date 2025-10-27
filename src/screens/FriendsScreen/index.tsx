import React, { useState } from "react";
import { View, FlatList } from "react-native";
import { Text, FAB, Searchbar } from "react-native-paper";
import { ResponsiveContainer } from "../../components";
import { FriendCard, type Friend } from "./FriendCard";
import { InviteCard } from "./InviteCard";

export default function FriendsScreen() {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const friends: Friend[] = [
    {
      id: "1",
      name: "Alice Smith",
      email: "alice@example.com",
      totalLists: 15,
      status: "online",
    },
    {
      id: "2",
      name: "Bob Johnson",
      email: "bob@example.com",
      totalLists: 8,
      status: "offline",
    },
    {
      id: "3",
      name: "Charlie Brown",
      email: "charlie@example.com",
      totalLists: 12,
      status: "online",
    },
    {
      id: "4",
      name: "Diana Prince",
      email: "diana@example.com",
      totalLists: 6,
      status: "offline",
    },
  ];

  const handleInviteFriend = (friendId: string) => {
    console.log("Invite friend:", friendId);
  };

  const handleAddFriend = () => {
    console.log("Add new friend");
  };

  const renderFriend = ({ item }: { item: Friend }) => (
    <FriendCard friend={item} onInvite={handleInviteFriend} />
  );

  return (
    <ResponsiveContainer maxWidth={1000}>
      <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
        <View style={{ padding: 16, paddingTop: 8 }}>
          <Text
            variant="headlineMedium"
            style={{ fontWeight: "bold", marginBottom: 4 }}
          >
            Friends
          </Text>
          <Text variant="bodyMedium" style={{ opacity: 0.7 }}>
            Collaborate on your lists
          </Text>
        </View>

        <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
          <Searchbar
            placeholder="Search friends..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={{ elevation: 2 }}
          />
        </View>

        <InviteCard onInvite={handleAddFriend} />

        <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
          <Text variant="titleMedium">My Friends ({friends.length})</Text>
        </View>

        <FlatList
          data={friends}
          renderItem={renderFriend}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, paddingTop: 8 }}
          showsVerticalScrollIndicator={false}
        />

        <FAB
          icon="account-plus"
          label="Add Friend"
          style={{ position: "absolute", margin: 16, right: 0, bottom: 0 }}
          onPress={handleAddFriend}
        />
      </View>
    </ResponsiveContainer>
  );
}

import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Avatar, useTheme } from "react-native-paper";
import type { IUser } from "../../types";

interface ProfileHeaderProps {
  user: IUser;
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  const theme = useTheme();

  const getInitials = () => {
    if (user.firstName && user.lastName) {
      return `${user.firstName.charAt(0)}${user.lastName.charAt(
        0
      )}`.toUpperCase();
    }
    if (user.firstName) {
      return user.firstName.charAt(0).toUpperCase();
    }
    if (user.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return "U";
  };

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <View style={styles.header}>
      <Avatar.Text
        size={80}
        label={getInitials()}
        style={[styles.avatar, { backgroundColor: theme.colors.primary }]}
      />
      <Text
        variant="headlineMedium"
        style={{ fontWeight: "bold", marginBottom: 4 }}
      >
        {user.firstName && user.lastName
          ? `${user.firstName} ${user.lastName}`
          : user.firstName || user.email || "User"}
      </Text>
      <Text variant="bodyLarge" style={{ opacity: 0.7 }}>
        {user.email || "No email"}
      </Text>
      {user.favDrink && (
        <Text variant="bodyMedium" style={{ marginTop: 4, opacity: 0.8 }}>
          🍺 Favorite: {user.favDrink}
        </Text>
      )}
      {user.createdAt && (
        <Text variant="bodySmall" style={{ marginTop: 8, opacity: 0.6 }}>
          Member since {formatDate(user.createdAt)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    padding: 24,
  },
  avatar: {
    marginBottom: 16,
  },
});

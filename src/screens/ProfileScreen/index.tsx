import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Alert } from "react-native";
import { Text, Button, useTheme } from "react-native-paper";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";
import { getUserId } from "../../redux/authSelectors";
import { useGetUserQuery } from "../../redux/api/userApi";
import {
  LoadingState,
  ErrorState,
  ResponsiveContainer,
} from "../../components";
import { ProfileHeader } from "./ProfileHeader";
import { StatsCard } from "./StatsCard";
import { SettingsSection } from "./SettingsSection";
import EditProfileModal from "./EditProfileModal";
import supabase from "../../services/supabase";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/authSlice";

type RootStackParamList = {
  Login: undefined;
  Main: undefined;
};

type ProfileScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Main">;
};

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const userId = useSelector(getUserId);
  const [editModalVisible, setEditModalVisible] = useState(false);

  const {
    data: user,
    isLoading,
    error,
  } = useGetUserQuery(userId || "", {
    skip: !userId,
    refetchOnMountOrArgChange: true,
  });

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      dispatch(logout());
      navigation.replace("Login");
    } catch (error: any) {
      Alert.alert("Error", "Failed to logout. Please try again.");
      console.error("Error logging out:", error);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LoadingState message="Loading profile..." />
      </View>
    );
  }

  if (error || !user) {
    return (
      <View style={styles.container}>
        <ErrorState
          title="Error loading profile"
          message="Could not load your profile information."
        />
      </View>
    );
  }

  const stats = [
    { label: "Total Lists", value: "0" },
    { label: "Total Spent", value: "0 Kč" },
    { label: "Friends", value: "0" },
  ];

  const accountItems = [
    {
      title: "Edit Profile",
      description: "Update your personal information",
      icon: "account-edit",
      onPress: () => setEditModalVisible(true),
    },
    {
      title: "Payment Methods",
      description: "Manage your payment options",
      icon: "credit-card",
      onPress: () => {},
    },
    {
      title: "Notifications",
      description: "Configure your notifications",
      icon: "bell",
      onPress: () => {},
    },
  ];

  const preferencesItems = [
    {
      title: "Currency",
      description: "USD ($)",
      icon: "currency-usd",
      onPress: () => {},
    },
    {
      title: "Language",
      description: "English",
      icon: "translate",
      onPress: () => {},
    },
    {
      title: "Theme",
      description: "Light mode",
      icon: "palette",
      onPress: () => {},
    },
  ];

  const aboutItems = [
    {
      title: "Privacy Policy",
      description: "",
      icon: "shield-lock",
      onPress: () => {},
    },
    {
      title: "Terms of Service",
      description: "",
      icon: "file-document",
      onPress: () => {},
    },
    {
      title: "Help & Support",
      description: "",
      icon: "help-circle",
      onPress: () => {},
    },
  ];

  return (
    <ResponsiveContainer maxWidth={1000}>
      <ScrollView style={styles.container}>
        <ProfileHeader user={user} />

        <StatsCard stats={stats} />

        <SettingsSection title="Account Settings" items={accountItems} />

        <SettingsSection title="Preferences" items={preferencesItems} />

        <SettingsSection title="About" items={aboutItems} />

        <Button
          mode="outlined"
          onPress={handleLogout}
          style={styles.logoutButton}
          textColor={theme.colors.error}
        >
          Logout
        </Button>

        <View style={styles.footer}>
          <Text variant="bodySmall" style={styles.version}>
            BeerMeter v1.0.0
          </Text>
        </View>

        <EditProfileModal
          visible={editModalVisible}
          onDismiss={() => setEditModalVisible(false)}
          user={user}
        />
      </ScrollView>
    </ResponsiveContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  logoutButton: {
    margin: 16,
    marginTop: 8,
  },
  footer: {
    alignItems: "center",
    padding: 24,
  },
  version: {
    opacity: 0.5,
  },
});

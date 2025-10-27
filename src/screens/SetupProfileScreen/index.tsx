import React, { useState } from "react";
import {
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { getUserId } from "../../redux/authSelectors";
import { useUpdateUserMutation } from "../../redux/api/userApi";
import { AppHeader } from "../LoginScreen/AppHeader";
import { SetupProfileFormFields } from "./SetupProfileFormFields";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ResponsiveContainer } from "../../components";

type RootStackParamList = {
  Login: undefined;
  Main: undefined;
  SetupProfile: undefined;
};

type SetupProfileScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "SetupProfile">;
};

interface SetupProfileForm {
  firstName: string;
  lastName: string;
  favDrink: string;
}

export default function SetupProfileScreen({
  navigation,
}: SetupProfileScreenProps) {
  const userId = useSelector(getUserId);
  const [updateUser, { isLoading }] = useUpdateUserMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SetupProfileForm>({
    defaultValues: {
      firstName: "",
      lastName: "",
      favDrink: "",
    },
  });

  const onSubmit = async (data: SetupProfileForm) => {
    if (!userId) {
      Alert.alert("Error", "User ID not found");
      return;
    }

    try {
      await updateUser({
        userId,
        ...data,
      }).unwrap();
      Alert.alert("Success", "Profile updated successfully!");
      navigation.replace("Main");
    } catch (error: any) {
      Alert.alert("Error", "Failed to update profile. Please try again.");
      console.error("Error updating profile:", error);
    }
  };

  const handleSkip = () => {
    navigation.replace("Main");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, backgroundColor: "#fff" }}
    >
      <ResponsiveContainer disableTopPadding>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
            <AppHeader
              title="Complete Your Profile"
              subtitle="Let's personalize your BeerMeter experience"
            />

            <SetupProfileFormFields
              control={control}
              errors={errors}
              loading={isLoading}
              onSubmit={handleSubmit(onSubmit)}
              onSkip={handleSkip}
            />
          </View>
        </ScrollView>
      </ResponsiveContainer>
    </KeyboardAvoidingView>
  );
}

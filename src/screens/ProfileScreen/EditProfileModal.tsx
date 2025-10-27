import React, { useEffect } from "react";
import { View, StyleSheet, ScrollView, Alert } from "react-native";
import { Portal, Dialog, Text } from "react-native-paper";
import { useForm, Controller } from "react-hook-form";
import { CustomButton, CustomTextInput, CustomSelect } from "../../components";
import type { SelectOption } from "../../components/CustomSelect";
import { useUpdateUserMutation } from "../../redux/api/userApi";
import { IUser } from "../../types";

interface EditProfileModalProps {
  visible: boolean;
  onDismiss: () => void;
  user: IUser;
}

interface ProfileFormData {
  firstName: string;
  lastName: string;
  favDrink: string;
}

const DRINK_OPTIONS: SelectOption[] = [
  { value: "Beer", label: "Beer" },
  { value: "Wine", label: "Wine" },
  { value: "Whiskey", label: "Whiskey" },
  { value: "Vodka", label: "Vodka" },
  { value: "Rum", label: "Rum" },
  { value: "Gin", label: "Gin" },
  { value: "Tequila", label: "Tequila" },
  { value: "Cocktails", label: "Cocktails" },
  { value: "Other", label: "Other" },
];

export default function EditProfileModal({
  visible,
  onDismiss,
  user,
}: EditProfileModalProps) {
  const [updateUser, { isLoading }] = useUpdateUserMutation();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormData>({
    defaultValues: {
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      favDrink: user.favDrink || "",
    },
  });

  // Reset form when user data changes
  useEffect(() => {
    reset({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      favDrink: user.favDrink || "",
    });
  }, [user, reset]);

  const onSubmit = async (data: ProfileFormData) => {
    try {
      if (!user.userId) {
        Alert.alert("Error", "User ID is missing");
        return;
      }

      await updateUser({
        userId: user.userId,
        firstName: data.firstName,
        lastName: data.lastName,
        favDrink: data.favDrink,
      }).unwrap();

      Alert.alert("Success", "Profile updated successfully!");
      onDismiss();
    } catch (error: any) {
      Alert.alert("Error", error?.message || "Failed to update profile");
    }
  };

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss} style={styles.dialog}>
        <Dialog.Title>Edit Profile</Dialog.Title>
        <Dialog.Content style={styles.dialogContent}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{ gap: 16 }}>
              <Text
                variant="bodyMedium"
                style={{ fontWeight: "600", marginTop: 8, marginBottom: 4 }}
              >
                Personal Information
              </Text>

              <Controller
                control={control}
                name="firstName"
                rules={{
                  required: "First name is required",
                  minLength: {
                    value: 2,
                    message: "First name must be at least 2 characters",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomTextInput
                    label="First Name *"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={!!errors.firstName}
                    placeholder="e.g., John"
                  />
                )}
              />
              {errors.firstName && (
                <Text
                  variant="bodySmall"
                  style={{ color: "#d32f2f", marginTop: -12 }}
                >
                  {errors.firstName.message}
                </Text>
              )}

              <Controller
                control={control}
                name="lastName"
                rules={{
                  required: "Last name is required",
                  minLength: {
                    value: 2,
                    message: "Last name must be at least 2 characters",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomTextInput
                    label="Last Name *"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={!!errors.lastName}
                    placeholder="e.g., Doe"
                  />
                )}
              />
              {errors.lastName && (
                <Text
                  variant="bodySmall"
                  style={{ color: "#d32f2f", marginTop: -12 }}
                >
                  {errors.lastName.message}
                </Text>
              )}

              <Text
                variant="bodyMedium"
                style={{ fontWeight: "600", marginTop: 8, marginBottom: 4 }}
              >
                Preferences
              </Text>

              <Controller
                control={control}
                name="favDrink"
                rules={{ required: "Favorite drink is required" }}
                render={({ field: { onChange, value } }) => (
                  <CustomSelect
                    label="Favorite Drink *"
                    value={value}
                    options={DRINK_OPTIONS}
                    onValueChange={onChange}
                    error={!!errors.favDrink}
                    placeholder="Select your favorite drink"
                  />
                )}
              />
              {errors.favDrink && (
                <Text
                  variant="bodySmall"
                  style={{ color: "#d32f2f", marginTop: -12 }}
                >
                  {errors.favDrink.message}
                </Text>
              )}

              <View style={styles.helperTextContainer}>
                <Text
                  variant="bodySmall"
                  style={{ color: "#0369a1", lineHeight: 18 }}
                >
                  💡 Your profile information helps personalize your experience
                </Text>
              </View>
            </View>
          </ScrollView>
        </Dialog.Content>

        <Dialog.Actions style={styles.dialogActions}>
          <CustomButton
            mode="outlined"
            onPress={onDismiss}
            disabled={isLoading}
            style={{ flex: 1, backgroundColor: "white" }}
          >
            Cancel
          </CustomButton>
          <CustomButton
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={isLoading}
            style={{ flex: 1 }}
          >
            Save Changes
          </CustomButton>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}

const styles = StyleSheet.create({
  dialog: {
    borderRadius: 16,
    maxWidth: 500,
    alignSelf: "center",
    width: "90%",
  },
  dialogContent: {
    paddingTop: 8,
    paddingBottom: 16,
    maxHeight: 500,
  },
  helperTextContainer: {
    backgroundColor: "#f0f9ff",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  dialogActions: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 8,
  },
});

import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { Controller, Control, FieldErrors } from "react-hook-form";
import { CustomButton, CustomTextInput } from "../../components";

interface SetupProfileForm {
  firstName: string;
  lastName: string;
  favDrink: string;
}

interface SetupProfileFormProps {
  control: Control<SetupProfileForm>;
  errors: FieldErrors<SetupProfileForm>;
  loading: boolean;
  onSubmit: () => void;
  onSkip: () => void;
}

export function SetupProfileFormFields({
  control,
  errors,
  loading,
  onSubmit,
  onSkip,
}: SetupProfileFormProps) {
  const favDrinkOptions = [
    "Beer",
    "Wine",
    "Cocktails",
    "Spirits",
    "Soft Drinks",
    "Other",
  ];

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="firstName"
        rules={{
          required: "First name is required",
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomTextInput
            label="First Name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            style={styles.input}
            error={!!errors.firstName}
          />
        )}
      />
      {errors.firstName && (
        <Text style={styles.errorText}>{errors.firstName.message}</Text>
      )}

      <Controller
        control={control}
        name="lastName"
        rules={{
          required: "Last name is required",
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomTextInput
            label="Last Name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            style={styles.input}
            error={!!errors.lastName}
          />
        )}
      />
      {errors.lastName && (
        <Text style={styles.errorText}>{errors.lastName.message}</Text>
      )}

      <Controller
        control={control}
        name="favDrink"
        rules={{
          required: "Please select your favorite drink",
        }}
        render={({ field: { onChange, value } }) => (
          <CustomTextInput
            label="Favorite Drink"
            value={value}
            onChangeText={onChange}
            style={styles.input}
            error={!!errors.favDrink}
            placeholder="e.g., Beer, Wine, Cocktails..."
          />
        )}
      />
      {errors.favDrink && (
        <Text style={styles.errorText}>{errors.favDrink.message}</Text>
      )}
      <Text variant="bodySmall" style={styles.hintText}>
        Suggestions: {favDrinkOptions.join(", ")}
      </Text>

      <CustomButton
        mode="contained"
        onPress={onSubmit}
        style={styles.submitButton}
        loading={loading}
        disabled={loading}
      >
        {loading ? "Saving..." : "Complete Profile"}
      </CustomButton>

      <CustomButton mode="text" onPress={onSkip} style={styles.skipButton}>
        Skip for now
      </CustomButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  input: {
    marginBottom: 16,
  },
  errorText: {
    color: "#d32f2f",
    fontSize: 12,
    marginTop: -12,
    marginBottom: 8,
    marginLeft: 12,
  },
  hintText: {
    marginTop: -8,
    marginBottom: 16,
    marginLeft: 12,
    opacity: 0.6,
  },
  submitButton: {
    marginTop: 8,
    paddingVertical: 6,
  },
  skipButton: {
    marginTop: 8,
    backgroundColor: "transparent",
  },
});

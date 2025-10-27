import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Text, TextInput } from "react-native-paper";
import { Controller, Control, FieldErrors } from "react-hook-form";
import { CustomButton, CustomTextInput } from "../../components";
import type { IEmailLayout } from "../../types";

interface LoginFormProps {
  control: Control<IEmailLayout>;
  errors: FieldErrors<IEmailLayout>;
  isLogin: boolean;
  loading: boolean;
  onSubmit: () => void;
  onToggleMode: () => void;
}

export function LoginForm({
  control,
  errors,
  isLogin,
  loading,
  onSubmit,
  onToggleMode,
}: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="email"
        rules={{
          required: "Email is required",
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "Invalid email address",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomTextInput
            label="Email"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            error={!!errors.email}
          />
        )}
      />
      {errors.email && (
        <Text style={styles.errorText}>{errors.email.message}</Text>
      )}

      <Controller
        control={control}
        name="password"
        rules={{
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomTextInput
            label="Password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            secureTextEntry={!showPassword}
            style={styles.input}
            error={!!errors.password}
            right={
              <TextInput.Icon
                icon={showPassword ? "eye-off" : "eye"}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
          />
        )}
      />
      {errors.password && (
        <Text style={styles.errorText}>{errors.password.message}</Text>
      )}

      <CustomButton
        mode="contained"
        onPress={onSubmit}
        style={styles.submitButton}
        loading={loading}
        disabled={loading}
      >
        {loading ? "Processing..." : isLogin ? "Login" : "Sign Up"}
      </CustomButton>

      <CustomButton
        mode="text"
        onPress={onToggleMode}
        style={styles.toggleButton}
      >
        {isLogin
          ? "Don't have an account? Sign Up"
          : "Already have an account? Login"}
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
  submitButton: {
    marginTop: 8,
    paddingVertical: 6,
  },
  toggleButton: {
    marginTop: 16,
    backgroundColor: "transparent",
  },
});

import React from "react";
import { TextInput as PaperTextInput, useTheme } from "react-native-paper";
import { StyleProp, ViewStyle, KeyboardTypeOptions } from "react-native";

interface CustomTextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  error?: boolean;
  disabled?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  mode?: "flat" | "outlined";
  style?: StyleProp<ViewStyle>;
  right?: React.ReactNode;
}

export const CustomTextInput: React.FC<CustomTextInputProps> = ({
  label,
  value,
  onChangeText,
  onBlur,
  placeholder,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  error = false,
  disabled = false,
  multiline = false,
  numberOfLines = 1,
  mode = "outlined",
  style,
  right,
}) => {
  const theme = useTheme();

  return (
    <PaperTextInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      onBlur={onBlur}
      placeholder={placeholder}
      mode={mode}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      autoCapitalize={autoCapitalize}
      error={error}
      disabled={disabled}
      multiline={multiline}
      numberOfLines={numberOfLines}
      style={style}
      right={right}
    />
  );
};

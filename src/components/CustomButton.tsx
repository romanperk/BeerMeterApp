import React from "react";
import { Button as PaperButton, useTheme } from "react-native-paper";
import { StyleProp, ViewStyle } from "react-native";

interface CustomButtonProps {
  mode?: "text" | "outlined" | "contained" | "elevated" | "contained-tonal";
  color?: string;
  onPress: () => void;
  children: React.ReactNode;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  mode = "contained",
  color,
  onPress,
  children,
  icon,
  loading = false,
  disabled = false,
  style,
  contentStyle,
}) => {
  const theme = useTheme();

  return (
    <PaperButton
      mode={mode}
      buttonColor={color || theme.colors.primary}
      onPress={onPress}
      icon={icon}
      loading={loading}
      disabled={disabled || loading}
      style={style}
      contentStyle={contentStyle}
    >
      {children}
    </PaperButton>
  );
};

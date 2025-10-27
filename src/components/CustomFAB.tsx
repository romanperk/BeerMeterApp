import React from "react";
import { FAB as PaperFAB, useTheme } from "react-native-paper";
import { StyleProp, ViewStyle } from "react-native";

interface CustomFABProps {
  icon: string;
  label?: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  variant?: "primary" | "secondary" | "tertiary" | "surface";
}

export const CustomFAB: React.FC<CustomFABProps> = ({
  icon,
  label,
  onPress,
  style,
  variant = "primary",
}) => {
  const theme = useTheme();

  return (
    <PaperFAB
      icon={icon}
      label={label}
      onPress={onPress}
      style={[{ position: "absolute", margin: 16, right: 0, bottom: 0 }, style]}
      variant={variant}
    />
  );
};

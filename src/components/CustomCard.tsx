import React from "react";
import { Card as PaperCard, useTheme } from "react-native-paper";
import { StyleProp, ViewStyle } from "react-native";

interface CustomCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  elevation?: number;
}

export const CustomCard: React.FC<CustomCardProps> = ({
  children,
  onPress,
  style,
  elevation = 3,
}) => {
  const theme = useTheme();

  return (
    <PaperCard
      style={[{ marginBottom: 16, borderRadius: 20, elevation }, style]}
      onPress={onPress}
    >
      <PaperCard.Content>{children}</PaperCard.Content>
    </PaperCard>
  );
};

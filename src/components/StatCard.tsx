import React from "react";
import { View } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { CustomCard } from "./CustomCard";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: string;
}

export default function StatCard({ label, value, icon }: StatCardProps) {
  const theme = useTheme();

  return (
    <CustomCard style={{ flex: 1, margin: 8, elevation: 2 }} elevation={2}>
      <View style={{ alignItems: "center", paddingVertical: 8 }}>
        {icon && <Text style={{ fontSize: 32, marginBottom: 8 }}>{icon}</Text>}
        <Text
          variant="headlineMedium"
          style={{
            fontWeight: "bold",
            marginBottom: 4,
            color: theme.colors.primary,
          }}
        >
          {value}
        </Text>
        <Text
          variant="bodyMedium"
          style={{ opacity: 0.7, textAlign: "center" }}
        >
          {label}
        </Text>
      </View>
    </CustomCard>
  );
}

import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { CustomCard } from "../../components";

interface TotalAmountCardProps {
  totalAmount: number;
  itemsCount: number;
}

export function TotalAmountCard({
  totalAmount,
  itemsCount,
}: TotalAmountCardProps) {
  const theme = useTheme();

  return (
    <CustomCard style={styles.totalCard} elevation={4}>
      <Text
        variant="titleMedium"
        style={{ opacity: 0.7, marginBottom: 8, textAlign: "center" }}
      >
        Total Amount
      </Text>
      <Text
        variant="displayMedium"
        style={{
          color: theme.colors.primary,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 16,
        }}
      >
        {totalAmount.toFixed(0)} Kč
      </Text>
      <View style={styles.statsRow}>
        <View style={{ flex: 1, alignItems: "center" }}>
          <Text variant="bodySmall" style={{ opacity: 0.6, marginBottom: 4 }}>
            Items
          </Text>
          <Text variant="titleLarge" style={{ fontWeight: "600" }}>
            {itemsCount}
          </Text>
        </View>
      </View>
    </CustomCard>
  );
}

const styles = StyleSheet.create({
  totalCard: {
    margin: 16,
    elevation: 4,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
});

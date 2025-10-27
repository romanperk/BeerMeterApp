import React from "react";
import { View } from "react-native";
import { Text, IconButton } from "react-native-paper";
import { CustomCard } from "../../components";
import type { IItem } from "../../types";

interface ItemCardProps {
  item: IItem;
  primaryColor: string;
  onEdit?: (item: IItem) => void;
  onDelete?: (itemId: string) => void;
}

export function ItemCard({
  item,
  primaryColor,
  onEdit,
  onDelete,
}: ItemCardProps) {
  const totalPrice = parseFloat(item.price || "0") * (item.amount || 0);

  return (
    <CustomCard elevation={2}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View style={{ flex: 1 }}>
          <Text variant="titleMedium">{item.name}</Text>
          <Text variant="bodySmall" style={{ opacity: 0.6, marginTop: 4 }}>
            {item.type}
            {item.size ? ` • ${item.size}` : ""}
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
          <View style={{ alignItems: "flex-end", marginRight: 8 }}>
            <Text variant="bodyMedium">x{item.amount}</Text>
            <Text variant="titleMedium" style={{ color: primaryColor }}>
              {totalPrice.toFixed(2)} Kč
            </Text>
          </View>
          {onEdit && (
            <IconButton
              icon="pencil"
              size={20}
              onPress={() => onEdit(item)}
              style={{ margin: 0 }}
            />
          )}
          {onDelete && (
            <IconButton
              icon="delete"
              size={20}
              onPress={() => onDelete(item.itemId!)}
              iconColor="#d32f2f"
              style={{ margin: 0 }}
            />
          )}
        </View>
      </View>
    </CustomCard>
  );
}

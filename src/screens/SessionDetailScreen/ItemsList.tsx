import React from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import { CustomButton, EmptyState } from "../../components";
import { ItemCard } from "./ItemCard";
import type { IItem } from "../../types";

interface ItemsListProps {
  items: IItem[] | undefined;
  onAddItem: () => void;
  onEditItem?: (item: IItem) => void;
  onDeleteItem?: (itemId: string) => void;
  primaryColor: string;
}

export function ItemsList({
  items,
  onAddItem,
  onEditItem,
  onDeleteItem,
  primaryColor,
}: ItemsListProps) {
  return (
    <View style={{ padding: 16, paddingTop: 8 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <Text variant="titleLarge" style={{ fontWeight: "bold" }}>
          Items ({items?.length || 0})
        </Text>
        <CustomButton mode="contained-tonal" icon="plus" onPress={onAddItem}>
          Add Item
        </CustomButton>
      </View>

      {items && items.length > 0 ? (
        items.map((item) => (
          <ItemCard
            key={item.itemId}
            item={item}
            primaryColor={primaryColor}
            onEdit={onEditItem}
            onDelete={onDeleteItem}
          />
        ))
      ) : (
        <EmptyState
          icon="🍺"
          title="No items yet"
          message="Add your first item to start tracking"
        />
      )}
    </View>
  );
}

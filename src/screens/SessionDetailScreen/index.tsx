import React, { useState } from "react";
import { View, ScrollView, Alert } from "react-native";
import { useTheme, Appbar, Menu } from "react-native-paper";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { getUserId } from "../../redux/authSelectors";
import {
  useGetListQuery,
  useDeleteListMutation,
  useUpdateListMutation,
} from "../../redux/api/listsApi";
import {
  useGetItemsQuery,
  useCreateItemMutation,
  useUpdateItemMutation,
  useDeleteItemMutation,
} from "../../redux/api/itemsApi";
import type { IItem } from "../../types";
import {
  LoadingState,
  ErrorState,
  ResponsiveContainer,
  Snackbar,
} from "../../components";
import { SessionHeader } from "./SessionHeader";
import { TotalAmountCard } from "./TotalAmountCard";
import { ItemsList } from "./ItemsList";
import { CreateItemModal, ItemFormData } from "./CreateItemModal";
import { EditItemModal } from "./EditItemModal";
import { EditListModal, ListFormData } from "./EditListModal";

type RootStackParamList = {
  Main: undefined;
  ListDetail: { listId: string };
};

type SessionDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "ListDetail"
>;

type SessionDetailScreenRouteProp = RouteProp<RootStackParamList, "ListDetail">;

type SessionDetailScreenProps = {
  navigation: SessionDetailScreenNavigationProp;
  route: SessionDetailScreenRouteProp;
};

export default function SessionDetailScreen({
  navigation,
  route,
}: SessionDetailScreenProps) {
  const theme = useTheme();
  const { listId } = route.params;
  const userId = useSelector(getUserId);

  const [menuVisible, setMenuVisible] = useState(false);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editListModalVisible, setEditListModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<IItem | null>(null);
  const [snackbar, setSnackbar] = useState<{
    visible: boolean;
    message: string;
  }>({
    visible: false,
    message: "",
  });

  const {
    data: list,
    isLoading: isListLoading,
    error: listError,
  } = useGetListQuery(
    { listId, userId: userId! },
    {
      skip: !listId || !userId,
      refetchOnMountOrArgChange: true,
    }
  );

  const { data: items, isLoading: isItemsLoading } = useGetItemsQuery(listId, {
    skip: !listId,
    refetchOnMountOrArgChange: true,
  });

  const [createItem, { isLoading: isCreating }] = useCreateItemMutation();
  const [updateItem, { isLoading: isUpdating }] = useUpdateItemMutation();
  const [deleteItem] = useDeleteItemMutation();
  const [deleteList, { isLoading: isDeleting }] = useDeleteListMutation();
  const [updateList, { isLoading: isUpdatingList }] = useUpdateListMutation();

  const totalAmount = items
    ? items.reduce(
        (sum: number, item: IItem) =>
          sum + parseFloat(item.price || "0") * (item.amount || 0),
        0
      )
    : 0;

  const handleAddItem = () => {
    setCreateModalVisible(true);
  };

  const handleCreateItem = async (data: ItemFormData) => {
    try {
      await createItem({
        listId,
        name: data.name,
        type: data.type,
        size: parseFloat(data.size) || undefined,
        amount: parseInt(data.amount),
        price: parseFloat(data.price),
      }).unwrap();
      setCreateModalVisible(false);
      setSnackbar({ visible: true, message: "Item added successfully! 🎉" });
    } catch (error) {
      console.error("Failed to create item:", error);
      Alert.alert("Error", "Failed to add item. Please try again.");
    }
  };

  const handleEditItem = (item: IItem) => {
    setSelectedItem(item);
    setEditModalVisible(true);
  };

  const handleUpdateItem = async (data: ItemFormData) => {
    if (!selectedItem?.itemId) return;

    try {
      await updateItem({
        itemId: selectedItem.itemId,
        name: data.name,
        type: data.type,
        size: data.size,
        amount: parseInt(data.amount),
        price: data.price,
      }).unwrap();
      setEditModalVisible(false);
      setSelectedItem(null);
      setSnackbar({ visible: true, message: "Item updated successfully! ✅" });
    } catch (error) {
      console.error("Failed to update item:", error);
      Alert.alert("Error", "Failed to update item. Please try again.");
    }
  };

  const handleDeleteItem = (itemId: string) => {
    Alert.alert("Delete Item", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteItem(itemId).unwrap();
            setSnackbar({ visible: true, message: "Item deleted! 🗑️" });
          } catch (error) {
            console.error("Failed to delete item:", error);
            Alert.alert("Error", "Failed to delete item. Please try again.");
          }
        },
      },
    ]);
  };

  const handleDeleteList = () => {
    setMenuVisible(false);
    Alert.alert(
      "Delete List",
      "Are you sure you want to delete this entire list? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteList(listId).unwrap();
              navigation.goBack();
              // Show snackbar would happen on previous screen
            } catch (error) {
              console.error("Failed to delete list:", error);
              Alert.alert("Error", "Failed to delete list. Please try again.");
            }
          },
        },
      ]
    );
  };

  const handleEditList = () => {
    setMenuVisible(false);
    setEditListModalVisible(true);
  };

  const handleUpdateList = async (data: ListFormData) => {
    try {
      await updateList({
        listId,
        place: data.place,
        type: data.type,
      }).unwrap();
      setEditListModalVisible(false);
      setSnackbar({ visible: true, message: "List updated! ✅" });
    } catch (error) {
      console.error("Failed to update list:", error);
      Alert.alert("Error", "Failed to update list. Please try again.");
    }
  };

  if (isListLoading || isItemsLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
        <Appbar.Header style={{ backgroundColor: theme.colors.primary }}>
          <Appbar.BackAction onPress={() => navigation.goBack()} color="#fff" />
          <Appbar.Content title="List Details" titleStyle={{ color: "#fff" }} />
        </Appbar.Header>
        <LoadingState message="Loading list..." />
      </View>
    );
  }

  if (listError || !list) {
    return (
      <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
        <Appbar.Header style={{ backgroundColor: theme.colors.primary }}>
          <Appbar.BackAction onPress={() => navigation.goBack()} color="#fff" />
          <Appbar.Content title="List Details" titleStyle={{ color: "#fff" }} />
        </Appbar.Header>
        <ErrorState
          title="List not found"
          message="This list doesn't exist or you're not authorized to view it."
        />
      </View>
    );
  }

  return (
    <ResponsiveContainer maxWidth={1000} disableTopPadding>
      <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
        <Appbar.Header style={{ backgroundColor: "white" }}>
          <Appbar.BackAction onPress={() => navigation.goBack()} color="#000" />
          <Appbar.Content title="List Details" titleStyle={{ color: "#000" }} />
          <Appbar.Action icon="share-variant" onPress={() => {}} color="#000" />
          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            anchor={
              <Appbar.Action
                icon="dots-vertical"
                onPress={() => setMenuVisible(true)}
                color="#000"
              />
            }
          >
            <Menu.Item
              onPress={handleEditList}
              title="Edit List Info"
              leadingIcon="pencil"
            />
            <Menu.Item
              onPress={handleDeleteList}
              title="Delete List"
              leadingIcon="delete"
            />
          </Menu>
        </Appbar.Header>

        <ScrollView>
          <SessionHeader
            placeName={list.place!}
            createdAt={list.createdAt!}
            type={list.type}
          />

          <TotalAmountCard
            totalAmount={totalAmount}
            itemsCount={items?.length || 0}
          />

          <ItemsList
            items={items}
            onAddItem={handleAddItem}
            onEditItem={handleEditItem}
            onDeleteItem={handleDeleteItem}
            primaryColor={theme.colors.primary}
          />

          <View style={{ height: 100 }} />
        </ScrollView>

        <CreateItemModal
          visible={createModalVisible}
          onDismiss={() => setCreateModalVisible(false)}
          onSubmit={handleCreateItem}
          isLoading={isCreating}
        />

        <EditItemModal
          visible={editModalVisible}
          onDismiss={() => {
            setEditModalVisible(false);
            setSelectedItem(null);
          }}
          onSubmit={handleUpdateItem}
          item={selectedItem}
          isLoading={isUpdating}
        />

        <EditListModal
          visible={editListModalVisible}
          onDismiss={() => setEditListModalVisible(false)}
          onSubmit={handleUpdateList}
          list={list}
          isLoading={isUpdatingList}
        />

        <Snackbar
          visible={snackbar.visible}
          onDismiss={() => setSnackbar({ ...snackbar, visible: false })}
          message={snackbar.message}
          duration={3000}
        />
      </View>
    </ResponsiveContainer>
  );
}

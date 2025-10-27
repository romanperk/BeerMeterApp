import React, { useState } from "react";
import { View, StyleSheet, FlatList } from "react-native";
import { Text, useTheme } from "react-native-paper";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";
import { getUserId } from "../../redux/authSelectors";
import {
  useGetListsQuery,
  useCreateListMutation,
} from "../../redux/api/listsApi";
import type { IList, SetUpListFormProps } from "../../types";
import {
  CustomCard,
  CustomFAB,
  LoadingState,
  ErrorState,
  EmptyState,
  ResponsiveContainer,
  Snackbar,
} from "../../components";
import { CreateListModal } from "./CreateListModal";
import { ListCard } from "./ListCard";

type MainTabParamList = {
  Home: undefined;
  History: undefined;
  Friends: undefined;
  Profile: undefined;
};

type RootStackParamList = {
  Main: undefined;
  ListDetail: { listId: string };
};

type HomeScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, "Home">,
  NativeStackNavigationProp<RootStackParamList>
>;

type HomeScreenProps = {
  navigation: HomeScreenNavigationProp;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const userId = useSelector(getUserId);
  const [modalVisible, setModalVisible] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    visible: boolean;
    message: string;
    type: "success" | "error";
  }>({
    visible: false,
    message: "",
    type: "success",
  });

  const {
    data: lists,
    isLoading,
    error,
  } = useGetListsQuery(userId!, {
    skip: !userId,
    refetchOnMountOrArgChange: true,
  });

  const [createList, { isLoading: isCreating }] = useCreateListMutation();

  // Helper function to handle list creation
  const handleCreateList = async (data: SetUpListFormProps) => {
    if (!userId) return;

    try {
      await createList({
        userId,
        place: data.place,
        type: data.type,
      }).unwrap();
      setModalVisible(false);
      setSnackbar({
        visible: true,
        message: `${data.place} created successfully! 🎉`,
        type: "success",
      });
    } catch (error) {
      console.error("Failed to create list:", error);
      setSnackbar({
        visible: true,
        message: "Failed to create list. Please try again.",
        type: "error",
      });
    }
  };

  // Count occurrences of each place to identify favorites
  const placeCounts =
    lists?.reduce((acc, list) => {
      const place = list.place || "Unknown";
      acc[place] = (acc[place] || 0) + 1;
      return acc;
    }, {} as Record<string, number>) || {};

  const handleNavigateToDetail = (listId: string) => {
    // @ts-ignore - Navigate to parent navigator
    navigation.getParent()?.navigate("ListDetail", { listId });
  };

  const renderListCard = ({ item }: { item: IList }) => (
    <ListCard
      item={item}
      onPress={handleNavigateToDetail}
      placeCounts={placeCounts}
    />
  );

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LoadingState message="Loading lists..." />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <ErrorState
          title="Error loading lists"
          message="Please try again later"
        />
      </View>
    );
  }

  if (!lists || lists.length === 0) {
    return (
      <>
        <View style={styles.container}>
          <EmptyState
            icon="📋"
            title="No lists yet"
            message="Create your first list to get started"
          />
        </View>

        <CustomFAB
          icon="plus"
          label="New List"
          onPress={() => {
            setModalVisible(true);
          }}
        />

        <CreateListModal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          onSubmit={handleCreateList}
          isLoading={isCreating}
        />

        <Snackbar
          visible={snackbar.visible}
          onDismiss={() => setSnackbar({ ...snackbar, visible: false })}
          message={snackbar.message}
          duration={3000}
        />
      </>
    );
  }

  return (
    <>
      <ResponsiveContainer maxWidth={1000}>
        <View style={styles.container}>
          <FlatList
            data={lists}
            renderItem={renderListCard}
            keyExtractor={(item) => item.listId!}
            numColumns={2}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={styles.columnWrapper}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={() => (
              <View>
                <View style={styles.header}>
                  <View>
                    <Text variant="headlineMedium" style={styles.headerTitle}>
                      My Lists
                    </Text>
                    <Text variant="bodyMedium" style={styles.headerSubtitle}>
                      {lists.length} {lists.length === 1 ? "list" : "lists"}
                    </Text>
                  </View>
                </View>
              </View>
            )}
          />
        </View>
      </ResponsiveContainer>

      <CustomFAB
        icon="plus"
        label="New List"
        onPress={() => {
          setModalVisible(true);
        }}
      />

      <CreateListModal
        visible={modalVisible}
        onDismiss={() => setModalVisible(false)}
        onSubmit={handleCreateList}
        isLoading={isCreating}
      />

      <Snackbar
        visible={snackbar.visible}
        onDismiss={() => setSnackbar({ ...snackbar, visible: false })}
        message={snackbar.message}
        duration={3000}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  fabCentered: {
    position: "relative",
    marginTop: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerTitle: {
    fontWeight: "bold",
    marginBottom: 4,
  },
  headerSubtitle: {
    opacity: 0.7,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
});

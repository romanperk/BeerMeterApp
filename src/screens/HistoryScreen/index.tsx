import React, { useState, useMemo } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Text, SegmentedButtons } from "react-native-paper";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";
import { getUserId } from "../../redux/authSelectors";
import { useGetListsQuery } from "../../redux/api/listsApi";
import type { IList } from "../../types";
import {
  LoadingState,
  ErrorState,
  EmptyState,
  ResponsiveContainer,
} from "../../components";
import { QuickStatsCard } from "./QuickStatsCard";
import { TopLocationsCard } from "./TopLocationsCard";
import { MonthlyBreakdownCard } from "./MonthlyBreakdownCard";
import { RecentSessionsList } from "./RecentSessionsList";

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

type HistoryScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, "History">,
  NativeStackNavigationProp<RootStackParamList>
>;

type HistoryScreenProps = {
  navigation: HistoryScreenNavigationProp;
};

type TimeFilter = "all" | "month" | "week";

interface LocationStats {
  place: string;
  count: number;
  lastVisit: string;
}

interface MonthlyData {
  month: string;
  count: number;
  lists: IList[];
}

export default function HistoryScreen({ navigation }: HistoryScreenProps) {
  const userId = useSelector(getUserId);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");

  const {
    data: lists,
    isLoading,
    error,
  } = useGetListsQuery(userId!, {
    skip: !userId,
    refetchOnMountOrArgChange: true,
  });

  // Calculate analytics from real data
  const analytics = useMemo(() => {
    if (!lists || lists.length === 0) {
      return {
        totalLists: 0,
        uniquePlaces: 0,
        topLocations: [],
        monthlyData: [],
        recentLists: [],
      };
    }

    // Filter by time period
    const now = new Date();
    const filteredLists = lists.filter((list) => {
      if (!list.createdAt) return false;
      const listDate = new Date(list.createdAt);

      if (timeFilter === "week") {
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return listDate >= weekAgo;
      } else if (timeFilter === "month") {
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return listDate >= monthAgo;
      }
      return true;
    });

    // Calculate location stats
    const locationMap = new Map<string, LocationStats>();
    filteredLists.forEach((list) => {
      const place = list.place || "Unknown";
      const existing = locationMap.get(place);
      if (existing) {
        existing.count++;
        if (
          list.createdAt &&
          new Date(list.createdAt) > new Date(existing.lastVisit)
        ) {
          existing.lastVisit = list.createdAt;
        }
      } else {
        locationMap.set(place, {
          place,
          count: 1,
          lastVisit: list.createdAt || "",
        });
      }
    });

    const topLocations = Array.from(locationMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Group by month
    const monthlyMap = new Map<string, MonthlyData>();
    filteredLists.forEach((list) => {
      if (!list.createdAt) return;
      const date = new Date(list.createdAt);
      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;
      const monthName = date.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });

      const existing = monthlyMap.get(monthKey);
      if (existing) {
        existing.count++;
        existing.lists.push(list);
      } else {
        monthlyMap.set(monthKey, {
          month: monthName,
          count: 1,
          lists: [list],
        });
      }
    });

    const monthlyData = Array.from(monthlyMap.values()).sort((a, b) =>
      b.month.localeCompare(a.month)
    );

    // Get recent lists
    const recentLists = [...filteredLists]
      .filter((list) => list.createdAt)
      .sort(
        (a, b) =>
          new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
      )
      .slice(0, 10);

    return {
      totalLists: filteredLists.length,
      uniquePlaces: locationMap.size,
      topLocations,
      monthlyData,
      recentLists,
    };
  }, [lists, timeFilter]);

  // Search filter
  const filteredRecentLists = useMemo(() => {
    if (!searchQuery) return analytics.recentLists;
    return analytics.recentLists.filter((list) =>
      list.place?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [analytics.recentLists, searchQuery]);

  if (isLoading) {
    return <LoadingState message="Loading history..." />;
  }

  if (error) {
    return <ErrorState message="Failed to load history" />;
  }

  if (!lists || lists.length === 0) {
    return (
      <EmptyState
        title="No History Yet"
        message="Your session history will appear here"
      />
    );
  }

  const handleNavigateToDetail = (listId: string) => {
    // @ts-ignore - Navigate to parent navigator
    navigation.getParent()?.navigate("ListDetail", { listId });
  };

  return (
    <ResponsiveContainer maxWidth={1000}>
      <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
        <View style={{ padding: 16, paddingTop: 8 }}>
          <Text variant="headlineMedium" style={{ fontWeight: "bold" }}>
            History & Insights
          </Text>
          <Text variant="bodyMedium" style={{ opacity: 0.6, marginTop: 4 }}>
            Discover your drinking patterns
          </Text>
        </View>

        {/* Time Filter */}
        <View style={styles.filterContainer}>
          <View style={styles.segmentedWrapper}>
            <SegmentedButtons
              value={timeFilter}
              onValueChange={(value) => setTimeFilter(value as TimeFilter)}
              buttons={[
                { value: "week", label: "Week", style: styles.segmentButton },
                { value: "month", label: "Month", style: styles.segmentButton },
                {
                  value: "all",
                  label: "All Time",
                  style: styles.segmentButton,
                },
              ]}
              density="regular"
            />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={{ paddingBottom: 16 }}
          showsVerticalScrollIndicator={false}
        >
          <QuickStatsCard
            totalLists={analytics.totalLists}
            uniquePlaces={analytics.uniquePlaces}
          />

          <TopLocationsCard locations={analytics.topLocations} />

          <MonthlyBreakdownCard monthlyData={analytics.monthlyData} />

          <RecentSessionsList
            lists={filteredRecentLists}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onItemPress={handleNavigateToDetail}
          />
        </ScrollView>
      </View>
    </ResponsiveContainer>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  segmentedWrapper: {
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#f5f5f5",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  segmentButton: {
    borderWidth: 0,
    borderColor: "transparent",
  },
  segmentedButtons: {
    color: "#000",
    overflow: "hidden",
  },
});

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import MainNavigator from "./MainNavigator";
import SessionDetailScreen from "../screens/SessionDetailScreen";
import SetupProfileScreen from "../screens/SetupProfileScreen";

export type RootStackParamList = {
  Login: undefined;
  SetupProfile: undefined;
  Main: undefined;
  ListDetail: { listId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SetupProfile" component={SetupProfileScreen} />
      <Stack.Screen name="Main" component={MainNavigator} />
      <Stack.Screen
        name="ListDetail"
        component={SessionDetailScreen}
        options={{
          presentation: "card",
        }}
      />
    </Stack.Navigator>
  );
}

import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { PaperProvider, MD3LightTheme } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { Session } from "@supabase/supabase-js";
import { Platform } from "react-native";

import RootNavigator from "./src/navigation/RootNavigator";
import { store } from "./src/redux/store";
import supabase from "./src/services/supabase";
import { login, logout } from "./src/redux/authSlice";

// Hide scrollbars on web while keeping scroll functionality
if (Platform.OS === "web") {
  const style = document.createElement("style");
  style.textContent = `
    /* Global app base styles */
    html, body, #root, #app {
      height: 100%;
      margin: 0;
      padding: 0;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
    }

    /* Hide scrollbars but keep scrolling */
    * {
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE and Edge */
    }
    *::-webkit-scrollbar {
      display: none; /* Chrome, Safari, Opera */
      width: 0;
      height: 0;
    }

    /* Make Paper components look a bit more modern */
    .paper-root {
      font-family: inherit;
    }
  `;
  document.head.appendChild(style);
}

const theme = {
  ...MD3LightTheme,
  roundness: 12,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#ff7a18",
    onPrimary: "#ffffff",
    primaryContainer: "#ff7a18",
    onPrimaryContainer: "#ffffff",
    secondary: "#ffd166",
    tertiary: "#ffe8a1",
    surface: "#ffffff",
    surfaceVariant: "#ffffff",
    onSurface: "#111827",
    elevation: {
      ...MD3LightTheme.colors.elevation,
      level0: "#ffffff",
      level1: "#ffffff",
      level2: "#ffffff",
      level3: "#ffffff",
      level4: "#ffffff",
      level5: "#ffffff",
    },
  },
};

const linking = {
  prefixes: ["http://localhost:8081", "beermeter://"],
  config: {
    screens: {
      Login: "login",
      Main: {
        path: "",
        screens: {
          Home: "",
          History: "history",
          Friends: "friends",
          Profile: "profile",
        },
      },
      ListDetail: "list/:listId",
    },
  },
};

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleAuthChange = async (newSession: Session | null) => {
      setSession(newSession);
      setLoading(false);

      if (newSession) {
        store.dispatch(
          login({
            userId: newSession.user.id,
            email: newSession.user.email || "",
          })
        );

        // Check if user exists in database, if not create them
        const { data: existingUser } = await supabase
          .from("users")
          .select("user_id")
          .eq("user_id", newSession.user.id)
          .single();

        if (!existingUser) {
          const { error: insertError } = await supabase.from("users").insert({
            user_id: newSession.user.id,
            email: newSession.user.email,
          });

          if (insertError) {
            console.error("Error inserting user:", insertError);
          }
        }
      } else {
        store.dispatch(logout());
      }
    };

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      handleAuthChange(session);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      handleAuthChange(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return null; // Or a loading screen
  }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <PaperProvider theme={theme}>
          <NavigationContainer linking={linking}>
            <RootNavigator />
            <StatusBar style="auto" />
          </NavigationContainer>
        </PaperProvider>
      </SafeAreaProvider>
    </Provider>
  );
}

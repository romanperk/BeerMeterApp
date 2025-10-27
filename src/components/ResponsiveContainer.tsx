import React from "react";
import { View, StyleSheet, Platform, useWindowDimensions } from "react-native";

interface ResponsiveContainerProps {
  children: React.ReactNode;
  maxWidth?: number;
  disableTopPadding?: boolean;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  maxWidth = 600,
  disableTopPadding = false,
}) => {
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const shouldConstrain = isWeb && width > maxWidth;

  if (!shouldConstrain) {
    return (
      <View
        style={[styles.mobileWrapper, disableTopPadding && { paddingTop: 0 }]}
      >
        {children}
      </View>
    );
  }

  return (
    <View style={[styles.webWrapper, disableTopPadding && { paddingTop: 24 }]}>
      <View style={[styles.constrainedContainer, { maxWidth }] as any}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mobileWrapper: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: "#ffffff",
  },
  webWrapper: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingVertical: 24,
    paddingTop: 60,
  },
  constrainedContainer: {
    flex: 1,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 6px 18px rgba(16,24,40,0.08)",
    elevation: 6,
  },
});

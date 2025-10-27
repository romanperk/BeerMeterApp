import React from "react";
import { StyleSheet, View } from "react-native";
import { Text, Card, List, Divider } from "react-native-paper";

interface MenuItem {
  title: string;
  description: string;
  icon: string;
  onPress: () => void;
}

interface SettingsSectionProps {
  title: string;
  items: MenuItem[];
}

export function SettingsSection({ title, items }: SettingsSectionProps) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text
          variant="titleLarge"
          style={{ fontWeight: "bold", marginBottom: 8 }}
        >
          {title}
        </Text>
      </Card.Content>
      {items.map((item, idx) => (
        <View key={item.title}>
          <List.Item
            title={item.title}
            description={item.description}
            left={(props) => <List.Icon {...props} icon={item.icon} />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={item.onPress}
          />
          {idx < items.length - 1 && <Divider />}
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 16,
    marginTop: 8,
    elevation: 2,
    borderRadius: 20,
  },
});

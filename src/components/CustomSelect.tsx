import React, { useState, useRef } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Portal, TextInput, List, Divider } from "react-native-paper";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  onValueChange: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
  placeholder?: string;
  maxHeight?: number;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  value,
  options,
  onValueChange,
  error = false,
  disabled = false,
  placeholder = "Select an option",
  maxHeight = 250,
}) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [dropdownLayout, setDropdownLayout] = useState({
    x: 0,
    y: 0,
    width: 0,
  });
  const dropdownRef = useRef<View>(null);

  const handleOpen = () => {
    if (disabled) return;

    dropdownRef.current?.measureInWindow((x, y, width, height) => {
      setDropdownLayout({
        x,
        y: y + height,
        width,
      });
    });
    setMenuVisible(true);
  };

  const handleSelect = (selectedValue: string) => {
    onValueChange(selectedValue);
    setMenuVisible(false);
  };

  const displayValue =
    options.find((opt) => opt.value === value)?.label || value;

  return (
    <View style={{ zIndex: 1000 }}>
      <View ref={dropdownRef}>
        <TouchableOpacity
          onPress={handleOpen}
          activeOpacity={0.7}
          disabled={disabled}
        >
          <View pointerEvents="none">
            <TextInput
              mode="outlined"
              label={label}
              value={displayValue}
              editable={false}
              error={error}
              disabled={disabled}
              placeholder={placeholder}
              right={
                <TextInput.Icon
                  icon={menuVisible ? "chevron-up" : "chevron-down"}
                />
              }
              style={styles.input}
            />
          </View>
        </TouchableOpacity>
      </View>

      {menuVisible && (
        <Portal>
          <TouchableOpacity
            style={styles.overlay}
            activeOpacity={1}
            onPress={() => setMenuVisible(false)}
          >
            <View
              style={[
                styles.dropdownList,
                {
                  position: "absolute",
                  top: dropdownLayout.y,
                  left: dropdownLayout.x,
                  width: dropdownLayout.width,
                  maxHeight,
                },
              ]}
            >
              <ScrollView
                nestedScrollEnabled
                showsVerticalScrollIndicator={true}
                style={{ maxHeight }}
              >
                {options.map((option, idx) => (
                  <View key={option.value}>
                    <List.Item
                      title={option.label}
                      onPress={() => handleSelect(option.value)}
                      right={(props) =>
                        value === option.value ? (
                          <List.Icon {...props} icon="check" color="#ff7a18" />
                        ) : null
                      }
                      titleStyle={
                        value === option.value
                          ? styles.selectedItemText
                          : undefined
                      }
                    />
                    {idx < options.length - 1 && <Divider />}
                  </View>
                ))}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </Portal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: "transparent",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  dropdownList: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedItemText: {
    fontWeight: "600",
    color: "#ff7a18",
  },
});

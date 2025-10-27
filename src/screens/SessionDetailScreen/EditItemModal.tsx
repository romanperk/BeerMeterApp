import React, { useEffect } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Portal, Dialog, Text } from "react-native-paper";
import { Controller, useForm } from "react-hook-form";
import { CustomTextInput, CustomButton, CustomSelect } from "../../components";
import type { SelectOption } from "../../components/CustomSelect";
import type { IItem } from "../../types";

interface EditItemModalProps {
  visible: boolean;
  onDismiss: () => void;
  onSubmit: (data: ItemFormData) => void;
  item: IItem | null;
  isLoading?: boolean;
}

export interface ItemFormData {
  name: string;
  type: string;
  size: string;
  amount: string;
  price: string;
}

const DRINK_TYPES: SelectOption[] = [
  { value: "Beer", label: "Beer 🍺" },
  { value: "Wine", label: "Wine 🍷" },
  { value: "Whiskey", label: "Whiskey 🥃" },
  { value: "Vodka", label: "Vodka" },
  { value: "Rum", label: "Rum" },
  { value: "Gin", label: "Gin" },
  { value: "Tequila", label: "Tequila" },
  { value: "Cocktail", label: "Cocktail 🍹" },
  { value: "Shot", label: "Shot" },
  { value: "Other", label: "Other" },
];

export function EditItemModal({
  visible,
  onDismiss,
  onSubmit,
  item,
  isLoading = false,
}: EditItemModalProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ItemFormData>({
    defaultValues: {
      name: "",
      type: "Beer",
      size: "",
      amount: "1",
      price: "",
    },
  });

  // Update form when item changes
  useEffect(() => {
    if (item) {
      reset({
        name: item.name || "",
        type: item.type || "Beer",
        size: item.size?.toString() || "",
        amount: item.amount?.toString() || "1",
        price: item.price?.toString() || "",
      });
    }
  }, [item, reset]);

  const handleClose = () => {
    onDismiss();
  };

  const handleFormSubmit = (data: ItemFormData) => {
    onSubmit(data);
  };

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={handleClose} style={styles.dialog}>
        <Dialog.Title>Edit Item</Dialog.Title>
        <Dialog.Content style={styles.dialogContent}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{ gap: 16 }}>
              <Text
                variant="bodyMedium"
                style={{ fontWeight: "600", marginTop: 8, marginBottom: 4 }}
              >
                Item Details
              </Text>

              <Controller
                control={control}
                name="name"
                rules={{
                  required: "Item name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomTextInput
                    label="Item Name *"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={!!errors.name}
                    placeholder="e.g., Pilsner Urquell"
                  />
                )}
              />
              {errors.name && (
                <Text
                  variant="bodySmall"
                  style={{ color: "#d32f2f", marginTop: -12 }}
                >
                  {errors.name.message}
                </Text>
              )}

              <Controller
                control={control}
                name="type"
                rules={{ required: "Type is required" }}
                render={({ field: { onChange, value } }) => (
                  <CustomSelect
                    label="Type *"
                    value={value}
                    options={DRINK_TYPES}
                    onValueChange={onChange}
                    error={!!errors.type}
                    placeholder="Select drink type"
                  />
                )}
              />
              {errors.type && (
                <Text
                  variant="bodySmall"
                  style={{ color: "#d32f2f", marginTop: -12 }}
                >
                  {errors.type.message}
                </Text>
              )}

              <View style={{ flexDirection: "row", gap: 8 }}>
                <View style={{ flex: 1 }}>
                  <Controller
                    control={control}
                    name="size"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <CustomTextInput
                        label="Size"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        error={!!errors.size}
                        placeholder="e.g., 0.5L"
                      />
                    )}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Controller
                    control={control}
                    name="amount"
                    rules={{
                      required: "Amount is required",
                      pattern: {
                        value: /^[1-9]\d*$/,
                        message: "Must be a positive number",
                      },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                      <CustomTextInput
                        label="Amount *"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        error={!!errors.amount}
                        placeholder="1"
                        keyboardType="numeric"
                      />
                    )}
                  />
                </View>
              </View>
              {(errors.size || errors.amount) && (
                <Text
                  variant="bodySmall"
                  style={{ color: "#d32f2f", marginTop: -12 }}
                >
                  {errors.size?.message || errors.amount?.message}
                </Text>
              )}

              <Controller
                control={control}
                name="price"
                rules={{
                  required: "Price is required",
                  pattern: {
                    value: /^\d+(\.\d{1,2})?$/,
                    message: "Invalid price format",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomTextInput
                    label="Price per Item (Kč) *"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={!!errors.price}
                    placeholder="e.g., 45.00"
                    keyboardType="decimal-pad"
                  />
                )}
              />
              {errors.price && (
                <Text
                  variant="bodySmall"
                  style={{ color: "#d32f2f", marginTop: -12 }}
                >
                  {errors.price.message}
                </Text>
              )}

              <View style={styles.helperTextContainer}>
                <Text
                  variant="bodySmall"
                  style={{ color: "#0369a1", lineHeight: 18 }}
                >
                  💡 Changes will be saved immediately
                </Text>
              </View>
            </View>
          </ScrollView>
        </Dialog.Content>

        <Dialog.Actions style={styles.dialogActions}>
          <CustomButton
            mode="outlined"
            onPress={handleClose}
            disabled={isLoading}
            style={{ flex: 1, backgroundColor: "white" }}
          >
            Cancel
          </CustomButton>
          <CustomButton
            mode="contained"
            onPress={handleSubmit(handleFormSubmit)}
            loading={isLoading}
            disabled={isLoading}
            style={{ flex: 1 }}
          >
            Save Changes
          </CustomButton>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}

const styles = StyleSheet.create({
  dialog: {
    borderRadius: 16,
    maxWidth: 500,
    alignSelf: "center",
    width: "90%",
  },
  dialogContent: {
    paddingTop: 8,
    paddingBottom: 16,
    maxHeight: 500,
  },
  helperTextContainer: {
    backgroundColor: "#f0f9ff",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  dialogActions: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 8,
  },
});

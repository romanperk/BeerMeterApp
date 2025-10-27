import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Portal, Dialog, Text } from "react-native-paper";
import { Controller, useForm } from "react-hook-form";
import { CustomTextInput, CustomButton, CustomSelect } from "../../components";
import type { SetUpListFormProps } from "../../types";
import type { SelectOption } from "../../components/CustomSelect";

interface CreateListModalProps {
  visible: boolean;
  onDismiss: () => void;
  onSubmit: (data: SetUpListFormProps) => void;
  isLoading?: boolean;
}

const PLACE_TYPES: SelectOption[] = [
  { value: "Bar", label: "Bar" },
  { value: "Pub", label: "Pub" },
  { value: "Restaurant", label: "Restaurant" },
  { value: "Club", label: "Club" },
  { value: "Home", label: "Home" },
  { value: "Other", label: "Other" },
];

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
  dialogActions: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 8,
  },
  helperTextContainer: {
    backgroundColor: "#f0f9ff",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
});

export const CreateListModal: React.FC<CreateListModalProps> = ({
  visible,
  onDismiss,
  onSubmit,
  isLoading = false,
}) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SetUpListFormProps>({
    defaultValues: {
      place: "",
      type: "Bar",
    },
  });

  const handleClose = () => {
    reset();
    onDismiss();
  };

  const handleFormSubmit = (data: SetUpListFormProps) => {
    onSubmit(data);
    reset();
  };

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={handleClose} style={styles.dialog}>
        <Dialog.Title>Create New List</Dialog.Title>
        <Dialog.Content style={styles.dialogContent}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{ gap: 16 }}>
              <Text
                variant="bodyMedium"
                style={{ fontWeight: "600", marginTop: 8, marginBottom: 4 }}
              >
                Where are you drinking?
              </Text>

              <Controller
                control={control}
                name="place"
                rules={{
                  required: "Place name is required",
                  minLength: {
                    value: 2,
                    message: "Place name must be at least 2 characters",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomTextInput
                    label="Place Name *"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={!!errors.place}
                    placeholder="e.g., O'Reilly's Pub"
                  />
                )}
              />
              {errors.place && (
                <Text
                  variant="bodySmall"
                  style={{ color: "#d32f2f", marginTop: -12 }}
                >
                  {errors.place.message}
                </Text>
              )}

              <Text
                variant="bodyMedium"
                style={{ fontWeight: "600", marginTop: 8, marginBottom: 4 }}
              >
                What type of place is it?
              </Text>

              <Controller
                control={control}
                name="type"
                rules={{ required: "Please select a place type" }}
                render={({ field: { onChange, value } }) => (
                  <CustomSelect
                    label="Place Type *"
                    value={value}
                    options={PLACE_TYPES}
                    onValueChange={onChange}
                    error={!!errors.type}
                    placeholder="Select type"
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

              <View style={styles.helperTextContainer}>
                <Text
                  variant="bodySmall"
                  style={{ color: "#0369a1", lineHeight: 18 }}
                >
                  💡 You can add items and track spending after creating the
                  list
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
            Create List
          </CustomButton>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};

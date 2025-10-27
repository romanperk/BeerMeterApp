import React from "react";
import { Snackbar as PaperSnackbar } from "react-native-paper";

interface SnackbarProps {
  visible: boolean;
  onDismiss: () => void;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onPress: () => void;
  };
}

export const Snackbar: React.FC<SnackbarProps> = ({
  visible,
  onDismiss,
  message,
  duration = 3000,
  action,
}) => {
  return (
    <PaperSnackbar
      visible={visible}
      onDismiss={onDismiss}
      duration={duration}
      action={action}
      style={{ marginBottom: 80 }}
    >
      {message}
    </PaperSnackbar>
  );
};

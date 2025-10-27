import React from "react";
import { Portal, Dialog, useTheme } from "react-native-paper";
import { StyleProp, ViewStyle } from "react-native";

interface CustomModalProps {
  visible: boolean;
  onDismiss: () => void;
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const CustomModal: React.FC<CustomModalProps> = ({
  visible,
  onDismiss,
  title,
  children,
  actions,
  style,
}) => {
  const theme = useTheme();

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss} style={style}>
        <Dialog.Title>{title}</Dialog.Title>
        <Dialog.Content>{children}</Dialog.Content>
        {actions && <Dialog.Actions>{actions}</Dialog.Actions>}
      </Dialog>
    </Portal>
  );
};

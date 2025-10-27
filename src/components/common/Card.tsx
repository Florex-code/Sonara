// src/components/common/Card.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import colors from "../../styles/colors";

type Props = {
  children: React.ReactNode;
  style?: any;
};

const Card: React.FC<Props> = ({ children, style }) => {
  return <View style={[styles.container, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    padding: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
});

export default Card;

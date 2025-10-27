// src/components/discovery/HomeSection.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../../styles/colors";

type Props = {
  title: string;
  children: React.ReactNode;
};

const HomeSection: React.FC<Props> = ({ title, children }) => {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginVertical: 12,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    marginBottom: 8,
    fontWeight: "700",
  },
});

export default HomeSection;

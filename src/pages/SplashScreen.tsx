// @ts-nocheck
import React, { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function SplashScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    // Wait 2 seconds, then go to Onboarding
    const timer = setTimeout(() => {
      navigation.replace("Onboarding"); // 👈 This line does the magic
    }, 2000);

    // Clean up timer when screen unmounts
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SONARA</Text>
      <ActivityIndicator size="large" color="#8A5CF6" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0F0F10",
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 4,
  },
});

// src/App.tsx
import React from "react";
import { StatusBar } from "react-native";

import { StoreProvider } from "./store";

export default function App() {
  return (
    <StoreProvider>
      <StatusBar barStyle="light-content" />
    </StoreProvider>
  );
}

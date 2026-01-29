// app/_layout.tsx
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider as PaperProvider } from "react-native-paper";
import { Slot } from "expo-router";

export default function RootLayout() {
  return (
    <PaperProvider>
      <SafeAreaProvider>
        <Slot /> {/* Semua halaman akan muncul di sini */}
      </SafeAreaProvider>
    </PaperProvider>
  );
}

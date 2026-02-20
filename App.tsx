import React from "react";
import { StatusBar, useColorScheme, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import GalleryPage from "./src/screens/GalleryPage";

export default function App() {
  const isDarkMode = useColorScheme() === "dark";

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
      />

      <View
        style={{
          flex: 1, // 🔥 MUST be inside style
          backgroundColor: isDarkMode ? "#000" : "#fff",
        }}
      >
        <GalleryPage />
      </View>
    </SafeAreaProvider>
  );
}

// import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
// import * as SplashScreen from "expo-splash-screen";
// import { useColorScheme } from "react-native";

// import { AnimatedSplashOverlay } from "@/components/animated-icon";
// import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
// import "@/src/global.css";
// import { createContext, useContext, useState } from "react";

// SplashScreen.preventAutoHideAsync();

// const ThemeContext = createContext({
//   mode: "light",
//   toggleTheme: () => {},
// });

// export const useAppTheme = () => useContext(ThemeContext);
// export default function TabLayout() {
//   const colorScheme = useColorScheme();
//   const [mode, setMode] = useState<"light" | "dark">(colorScheme || colorScheme === "dark" ? "dark" : "light");

//   const toggleTheme = () => {
//     setMode((prev) => (prev === "light" ? "dark" : "light"));
//   };

//   return (
//     <GluestackUIProvider mode={colorScheme === "dark" ? "dark" : "light"}>
//       <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
//         <AnimatedSplashOverlay />

//         <Stack screenOptions={{ headerShown: false }}>
//           <Stack.Screen name="(tabs)" />

//           <Stack.Screen
//             name="recipe/[id]/index"
//             options={{
//               headerShown: false,
//               animation: "slide_from_right",
//             }}
//           />
//         </Stack>
//       </ThemeProvider>
//     </GluestackUIProvider>
//   );
// }
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "@/src/global.css";
import React, { createContext, useState, useContext } from "react"; 

SplashScreen.preventAutoHideAsync();

const ThemeContext = createContext({
  mode: "light",
  toggleTheme: () => {},
});

export const useAppTheme = () => useContext(ThemeContext);

export default function TabLayout() {
  const colorScheme = useColorScheme();
  
  const [mode, setMode] = useState<"light" | "dark">(
    colorScheme === "dark" ? "dark" : "light"
  );

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      {/* 4️⃣ 💡 Gluestack နှင့် Expo Router ဆီသို့ စနစ်တကျ ပြောင်းလဲနေသော 'mode' ကို ထည့်ပေးခြင်း */}
      <GluestackUIProvider mode={mode}>
        <ThemeProvider value={mode === "dark" ? DarkTheme : DefaultTheme}>
          <AnimatedSplashOverlay />

          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />

            <Stack.Screen
              name="recipe/[id]/index"
              options={{
                headerShown: false,
                animation: "slide_from_right",
              }}
            />
          </Stack>
        </ThemeProvider>
      </GluestackUIProvider>
    </ThemeContext.Provider>
  );
}
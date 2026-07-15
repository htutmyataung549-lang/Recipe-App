
import { Tabs } from "expo-router";
import { Icon } from "@/components/ui/icon";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppTheme } from "../_layout";

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { mode } = useAppTheme(); 
  const isDarkMode = mode === "dark";

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: isDarkMode ? "#0f172a" : "#ffffff", // slate-900 : white
        },
        headerTintColor: isDarkMode ? "#ffffff" : "#0f172a",

        tabBarActiveTintColor: isDarkMode ? "#38bdf8" : "#0f172a", // sky-400  : slate-900
        tabBarInactiveTintColor: isDarkMode ? "#94a3b8" : "#64748b", // slate-400 : slate-500
        
        tabBarStyle: {
          backgroundColor: isDarkMode ? "#0f172a" : "#ffffff", // slate-900 : white
          borderTopColor: isDarkMode ? "#1e293b" : "#e2e8f0",  // border အရောင်ကိုပါ မှောင်ပေးခြင်း
          height: 60 + (insets.bottom ? insets.bottom - 10 : 10),
          paddingBottom: insets.bottom ? insets.bottom : 10,
          paddingTop: 8,
        },
      }}
    >
      {/*  Home Tab */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />

      {/* About Tab */}
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          tabBarIcon: ({ color }) => (
            <Ionicons name="information-circle" size={24} color={color} />
          ),
        }}
      />

      {/*  Setting Tab */}
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => (
            <Ionicons name="settings-sharp" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
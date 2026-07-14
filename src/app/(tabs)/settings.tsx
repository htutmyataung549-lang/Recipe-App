import React from "react";
import { View, Text } from "react-native";
import { Heading } from "@/components/ui/heading";
import { Switch } from "@/components/ui/switch"
import {  Feather, Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../_layout";

export default function SettingScreen() {
  const { mode, toggleTheme } = useAppTheme();
  const isDarkMode = mode === "dark";

  return (
    <View className={`flex-1 p-4 ${isDarkMode ? "bg-slate-900" : "bg-slate-50"}`}>
      <Heading size="2xl" className={`mb-6 font-extrabold ${isDarkMode ? "text-white" : "text-slate-800"}`}>
        Settings <Feather name="settings" size={24} color="black" />
      </Heading>

      {/* Theme Settings Card */}
      <View className={`flex-row items-center justify-between p-4 rounded-xl border ${
        isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"
      }`}>
        <View className="flex-row items-center">
          <Ionicons 
            name={isDarkMode ? "moon" : "sunny"} 
            size={24} 
            color={isDarkMode ? "#fbbf24" : "#f59e0b"} 
          />
          <Text className={`ml-3 font-semibold text-base ${isDarkMode ? "text-slate-200" : "text-slate-700"}`}>
            {isDarkMode ? "Dark Mode" : "Light Mode"}
          </Text>
        </View>

        {/* 💡 Gluestack UI Switch ခလုတ် */}
        <Switch
          value={isDarkMode}
          onValueChange={toggleTheme}
          trackColor={{ false: "#cbd5e1", true: "#3b82f6" }}
          thumbColor={isDarkMode ? "#ffffff" : "#f4f4f5"}
        />
      </View>
      
      {/* Other Setting  */}
      <View className="mt-8 items-center">
        <Text className="text-xs text-slate-400">Recipe App v1.0.0</Text>
      </View>
    </View>
  );
}
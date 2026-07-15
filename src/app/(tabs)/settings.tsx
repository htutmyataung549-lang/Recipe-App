import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Heading } from "@/components/ui/heading";
import { Switch } from "@/components/ui/switch";
import { Divider } from "@/components/ui/divider";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../_layout";

export default function SettingScreen() {
  const { mode, toggleTheme } = useAppTheme();
  const isDarkMode = mode === "dark";

  const SettingRow = ({ icon, title, rightElement, onPress }: any) => (
    <TouchableOpacity 
      disabled={!onPress} 
      onPress={onPress}
      className={`flex-row items-center justify-between p-4 ${
        isDarkMode ? "active:bg-slate-700/50" : "active:bg-slate-100"
      }`}
    >
      <View className="flex-row items-center">
        {icon}
        <Text className={`ml-3 font-semibold text-base ${isDarkMode ? "text-slate-200" : "text-slate-700"}`}>
          {title}
        </Text>
      </View>
      {rightElement ? rightElement : <Ionicons name="chevron-forward" size={18} color={isDarkMode ? "#64748b" : "#94a3b8"} />}
    </TouchableOpacity>
  );

  return (
    <ScrollView className={`flex-1 ${isDarkMode ? "bg-slate-900" : "bg-slate-50"}`} contentContainerStyle={{ padding: 16 }}>
      <Heading size="2xl" className={`mb-6 font-extrabold flex-row items-center ${isDarkMode ? "text-white" : "text-slate-800"}`}>
        Settings{" "}
        <Feather name="settings" size={24} color={isDarkMode ? "white" : "#1e293b"} />
      </Heading>

      {/* 👤 1. Profile / Account Section Box */}
      <View className={`p-4 rounded-2xl mb-6 flex-row items-center border ${
        isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"
      }`}>
        <View className="w-12 h-12 rounded-full bg-blue-500 items-center justify-center">
          <Feather name="user" size={24} color="white" />
        </View>
        <View className="ml-4">
          <Text className={`font-bold text-lg ${isDarkMode ? "text-white" : "text-slate-800"}`}>Guest User</Text>
          <Text className="text-xs text-slate-400">happycooking@email.com</Text>
        </View>
      </View>

      {/* ⚙️ 2. App Preferences Group */}
      <Text className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Preferences</Text>
      <View className={`rounded-2xl overflow-hidden border mb-6 ${
        isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"
      }`}>
        {/* Dark Mode Row */}
        <SettingRow 
          title={isDarkMode ? "Dark Mode" : "Light Mode"}
          icon={
            <Ionicons 
              name={isDarkMode ? "moon" : "sunny"} 
              size={22} 
              color={isDarkMode ? "#fbbf24" : "#f59e0b"} 
            />
          }
          rightElement={
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: "#cbd5e1", true: "#3b82f6" }}
              thumbColor={isDarkMode ? "#ffffff" : "#f4f4f5"}
            />
          }
        />
        <Divider className={isDarkMode ? "bg-slate-700" : "bg-slate-100"} />
        
        {/* Push Notification Row (Static Switch) */}
        <SettingRow 
          title="Push Notifications"
          icon={<Ionicons name="notifications" size={22} color="#3b82f6" />}
          rightElement={
            <Switch
              value={true}
              trackColor={{ false: "#cbd5e1", true: "#3b82f6" }}
            />
          }
        />
      </View>

      {/* 🔗 3. More Actions Group */}
      <Text className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">More</Text>
      <View className={`rounded-2xl overflow-hidden border ${
        isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"
      }`}>
        <SettingRow 
          title="Share App" 
          icon={<Ionicons name="share-social" size={22} color="#10b981" />} 
          onPress={() => alert("Share App link")}
        />
        <Divider className={isDarkMode ? "bg-slate-700" : "bg-slate-100"} />
        <SettingRow 
          title="Rate Us" 
          icon={<Ionicons name="star" size={22} color="#eab308" />} 
          onPress={() => alert("Redirect to App Store")}
        />
        <Divider className={isDarkMode ? "bg-slate-700" : "bg-slate-100"} />
        <SettingRow 
          title="Clear Cache" 
          icon={<Ionicons name="trash" size={22} color="#ef4444" />} 
          onPress={() => alert("Cache cleared!")}
        />
      </View>
      
      {/* Footer Version Info */}
      <View className="mt-8 items-center mb-4">
        <Text className="text-xs text-slate-400">Recipe App v1.0.0</Text>
        <Text className="text-[10px] text-slate-400/70 mt-1">Made with ❤️ by Developer</Text>
      </View>
    </ScrollView>
  );
}
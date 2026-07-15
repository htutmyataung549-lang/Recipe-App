import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Heading } from "@/components/ui/heading";
import { Divider } from "@/components/ui/divider";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useAppTheme } from "../_layout"; 

export default function AboutScreen() {
  const { mode } = useAppTheme();
  const isDarkMode = mode === "dark";

  const FeatureRow = ({ icon, title, desc }: any) => (
    <View className="flex-row items-start mb-4">
      <View className={`p-2 rounded-xl mt-0.5 ${isDarkMode ? "bg-slate-800" : "bg-blue-50"}`}>
        {icon}
      </View>
      <View className="ml-3 flex-1">
        <Text className={`font-bold text-base ${isDarkMode ? "text-slate-100" : "text-slate-800"}`}>{title}</Text>
        <Text className="text-slate-400 text-sm mt-0.5">{desc}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView 
      className={`flex-1 ${isDarkMode ? "bg-slate-900" : "bg-slate-50"}`}
      contentContainerStyle={{ padding: 24, alignItems: 'center' }}
    >
      {/* 🍳  App Logo Section */}
      <View className={`w-20 h-20 rounded-2xl items-center justify-center shadow-sm mb-4 mt-2 ${
        isDarkMode ? "bg-slate-800" : "bg-white"
      }`}>
        <MaterialCommunityIcons name="silverware-fork-knife" size={40} color="#3b82f6" />
      </View>

      <Heading size="xl" className={`font-extrabold ${isDarkMode ? "text-white" : "text-slate-800"}`}>
        Recipe Finder
      </Heading>
      <Text className="text-xs text-slate-400 mt-1 font-medium">Version 1.0.0</Text>

      <Text className={`text-center mt-4 leading-relaxed px-2 text-base ${isDarkMode ? "text-slate-300" : "text-slate-500"}`}>
        This app helps you discover amazing recipes instantly. Explore international cuisines, manage ingredients, and cook like a chef!
      </Text>

      <Divider className={`w-full my-6 ${isDarkMode ? "bg-slate-800" : "bg-slate-200"}`} />

      {/* 🚀  Key Features Section */}
      <View className="w-full px-2">
        <Heading size="md" className={`mb-4 font-bold ${isDarkMode ? "text-white" : "text-slate-800"}`}>
          Key Features
        </Heading>

        <FeatureRow 
          icon={<Ionicons name="search" size={18} color="#3b82f6" />}
          title="Instant Search"
          desc="Find your favorite recipes by name or main ingredients easily."
        />
        <FeatureRow 
          icon={<Ionicons name="grid" size={18} color="#3b82f6" />}
          title="Category Browsing"
          desc="Explore categories ranging from Seafood, Beef, Desserts and more."
        />
        <FeatureRow 
          icon={<Ionicons name="share-social" size={18} color="#3b82f6" />}
          title="Easy Sharing"
          desc="Share your discovered cooking arts with family and friends instantly."
        />
      </View>

      <Divider className={`w-full my-4 ${isDarkMode ? "bg-slate-800" : "bg-slate-200"}`} />

      {/* 🌐  Data Provider & Credits Section */}
      <View className={`w-full p-4 rounded-2xl border flex-row items-center mt-2 ${
        isDarkMode ? "bg-slate-800/50 border-slate-800" : "bg-white border-slate-100"
      }`}>
        <Ionicons name="cloud-done-outline" size={24} color="#10b981" />
        <View className="ml-3 flex-1">
          <Text className={`text-xs font-bold ${isDarkMode ? "text-slate-400" : "text-slate-400"}`}>DATA POWERED BY</Text>
          <Text className={`font-semibold text-sm mt-0.5 ${isDarkMode ? "text-slate-200" : "text-slate-700"}`}>TheMealDB Open API</Text>
        </View>
      </View>

      <Text className="text-[11px] text-slate-400/60 mt-8 mb-4">
        © 2026 Recipe Finder App. All rights reserved.
      </Text>
    </ScrollView>
  );
}
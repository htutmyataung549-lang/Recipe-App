
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, Share, TouchableOpacity, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import {
  useToast,
  Toast,
  ToastTitle,
  ToastDescription,
} from "@/components/ui/toast";
import { Button, ButtonText } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { MealDBDetailResponse, RecipeDetail } from "@/types/todo";
import RecipeAccordion from "../../components/customs/RecipeAccordion";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../../_layout"; 

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { mode } = useAppTheme(); 
  const isDarkMode = mode === "dark";

  const [recipe, setRecipe] = useState<RecipeDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const toast = useToast();

  useEffect(() => {
    if (!id) return;

    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data: MealDBDetailResponse) => {
        if (data.meals && data.meals.length > 0) {
          setRecipe(data.meals[0]);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleShareRecipe = async () => {
    if (!recipe) return;
    try {
      const shareMessage =
        `🍽️ **${recipe.strMeal ?? "Delicious Recipe"}** (${
          recipe.strCategory ?? ""
        } / ${recipe.strArea ?? ""})\n\n` +
        `Hey! Look at this awesome recipe I found. Let's try cooking it!\n\n` +
        `🔗 Details here: https://www.themealdb.com/meal/${recipe.idMeal}`;

      await Share.share({
        message: shareMessage,
        title: `Recipe: ${recipe.strMeal ?? "Food"}`,
      });

      setTimeout(() => {
        toast.show({
          placement: "top", 
          duration: 3000,
          render: ({ id }) => {
            const uniqueToastId = "toast-" + id;
            return (
              <Toast 
                nativeID={uniqueToastId} 
                action="success" 
                variant="solid" 
                className="rounded-2xl px-6 py-4 shadow-xl items-center justify-center max-w-[80%]"
              >
                <View className="items-center justify-center">
                  <ToastTitle className="font-extrabold text-white text-lg text-center">
                    Success 🎉
                  </ToastTitle>
                  <ToastDescription className="font-medium text-slate-100 text-sm mt-1 text-center">
                    Recipe shared successfully!
                  </ToastDescription>
                </View>
              </Toast>
            );
          },
        });
      }, 500);
    } catch (err) {
      if (err instanceof Error) {
        Alert.alert("Error", err.message);
      }
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white dark:bg-slate-900">
        <Spinner size="large" />
      </View>
    );
  }

  if (!recipe) {
    return (
      <View className="flex-1 justify-center items-center bg-white dark:bg-slate-900">
        <Text className="text-slate-900 dark:text-slate-100 font-bold">Recipe not found!</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white dark:bg-slate-900">
      <View className="p-5">
        <View className="flex-row justify-between items-center mb-4 mt-6">
          <Heading
            size="xl"
            className="text-slate-900 dark:text-white flex-1 mr-4 font-bold"
            numberOfLines={2}
          >
            {recipe.strMeal}
          </Heading>
          
          <TouchableOpacity
            onPress={handleShareRecipe}
            className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full active:opacity-75 "
          >
            <Ionicons 
              name="share-social-outline" 
              size={22} 
              color={isDarkMode ? "#e2e8f0" : "#334155"} 
            />
          </TouchableOpacity>
        </View>

        <RecipeAccordion receipe={recipe} />

        <Button
          className="mt-8 bg-blue-500 dark:bg-blue-600 rounded-xl"
          onPress={() => router.back()}
        >
          <ButtonText className="font-bold text-slate-200 dark:text-white">
            Go To Home
          </ButtonText>
        </Button>
      </View>
    </ScrollView>
  );
}
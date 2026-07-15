
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, Share, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { MealDBDetailResponse, RecipeDetail } from '@/types/todo';
import RecipeAccordion from '../../components/customs/RecipeAccordion'; 
import { Ionicons } from '@expo/vector-icons';

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [recipe, setRecipe] = useState<RecipeDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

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
    if(!recipe) return;
    try{
      const shareMessage = `🍽️ **${recipe.strMeal ?? "Delicious Recipe"}** (${recipe.strCategory ?? ""} / ${recipe.strArea ?? ""})\n\n` +
                           `Hey! Look at this awesome recipe I found. Let's try cooking it!\n\n` +
                           `🔗 Details here: https://www.themealdb.com/meal/${recipe.idMeal}`;

      await Share.share({
          message : shareMessage,
          title : `Recipe: ${recipe.strMeal ?? "Food"}`
      })
    }catch (err) {
      if (err instanceof Error) {
        Alert.alert("Error", err.message);
      }
    }
  }

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <Spinner size="large" />
      </View>
    );
  }

  if (!recipe) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Recipe not found!</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-5">
       <View className='flex-row justify-between items-center mb-4 mt-6'>
         <Heading size="xl" className="text-slate-900 flex-1 mr-4 font-bold" numberOfLines={2}>{recipe.strMeal}</Heading>
         <TouchableOpacity onPress={handleShareRecipe} className="bg-slate-100 p-2 rounded-full active:opacity-75">
          <Ionicons name="share-social-outline" size={22} color="#334155" />
         </TouchableOpacity>
       </View>

        <RecipeAccordion receipe={recipe} />

        <Button className="mt-8 bg-blue-500 rounded-xl" onPress={() => router.back()}>
          <ButtonText className='font-bold text-slate-200'>Go To Home</ButtonText>
        </Button>
      </View>
    </ScrollView>
  );
}
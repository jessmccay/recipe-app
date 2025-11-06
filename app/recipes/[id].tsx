import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { useRouter, useSearchParams } from 'expo-router';
import AppText from '../components/AppText'; // your reusable text component

const MOCK_RECIPES = {
  '1': { id: '1', title: 'Apple Pie', thumbnail: 'https://via.placeholder.com/150', description: 'Delicious apple pie recipe...' },
  '2': { id: '2', title: 'Banana Bread', thumbnail: 'https://via.placeholder.com/150', description: 'Moist banana bread recipe...' },
  '3': { id: '3', title: 'Carrot Cake', thumbnail: 'https://via.placeholder.com/150', description: 'Spicy carrot cake recipe...' },
};

export default function RecipeDetail() {
  const { id } = useSearchParams();
  const recipe = MOCK_RECIPES[id as string];

  if (!recipe) return <AppText>Recipe not found.</AppText>;

  return (
    <View style={styles.container}>
      <AppText style={styles.title}>{recipe.title}</AppText>
      <Image source={{ uri: recipe.thumbnail }} style={styles.image} />
      <AppText style={styles.description}>{recipe.description}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  image: { width: '100%', height: 200, marginBottom: 12 },
  description: { fontSize: 16, color: '#fff' },
});

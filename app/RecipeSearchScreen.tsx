import React, { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';
import AppText from '../app/AppText';  // Your reusable Text component

interface Recipe {
  id: string;
  title: string;
  thumbnail: string;
  description: string;
}

const MOCK_RECIPES: Recipe[] = [
  { id: '1', title: 'Apple Pie', thumbnail: 'https://via.placeholder.com/150', description: 'Delicious apple pie recipe...' },
  { id: '2', title: 'Banana Bread', thumbnail: 'https://via.placeholder.com/150', description: 'Moist banana bread recipe...' },
  { id: '3', title: 'Carrot Cake', thumbnail: 'https://via.placeholder.com/150', description: 'Spicy carrot cake recipe...' },
];

export default function RecipeSearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Recipe[]>(MOCK_RECIPES);

  const handleSearch = (text: string) => {
    setQuery(text);
    const filtered = MOCK_RECIPES.filter(recipe =>
      recipe.title.toLowerCase().includes(text.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search recipes..."
        placeholderTextColor="#aaa"
        value={query}
        onChangeText={handleSearch}
      />
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.recipeItem}>
            <Link href={`/recipe/${item.id}`} asChild>
              <View style={styles.recipeContent}>
                <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
                <AppText style={styles.title}>{item.title}</AppText>
              </View>
            </Link>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#25292e',
  },
  input: {
    height: 40,
    backgroundColor: '#444',
    borderRadius: 5,
    paddingHorizontal: 10,
    color: '#fff',
    marginBottom: 16,
  },
  recipeItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#444',
    paddingVertical: 12,
  },
  recipeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
  },
});

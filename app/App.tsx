import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RecipeSearchScreen from './RecipeSearchScreen'; // Assuming RecipeSearchScreen.tsx is in the project root or adjust path accordingly

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <RecipeSearchScreen />
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  }
})
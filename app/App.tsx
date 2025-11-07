import React from 'react';
import { Link, router } from 'expo-router';
import { Button, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RecipeSearchScreen from './recipes';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <RecipeSearchScreen />
      <View style={styles.navButtons}>
      <Link href={{ pathname: "/recipes/[id]", params: { id: "123" } }} asChild>
  <Button title="Go to Recipe 123" />
</Link>


        <Button title="Go back" onPress={() => router.back()} />
      </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  navButtons: {
    marginTop: 20,
    paddingHorizontal: 10,
    gap: 10,
  },
});
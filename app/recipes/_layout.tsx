import { Stack } from 'expo-router';

export default function RecipesLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#6200ee' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },  }}>
      <Stack.Screen 
        name="index" 
        options={{ title: 'Recipes' }} 
      />
      <Stack.Screen 
        name="[id]" 
        options={({ route }) => ({
        
          title: `Recipe ${route.params.id}`,
        })} 
      />
    </Stack>
  );
}

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import RecipeSearchScreen from '../app/RecipeSearchScreen';

test('displays all recipes initially and filters results on search input', () => {
  const { getByPlaceholderText, queryByText } = render(<RecipeSearchScreen />);

  // Initially, all recipes are shown
  expect(queryByText('Apple Pie')).toBeTruthy();
  expect(queryByText('Banana Bread')).toBeTruthy();
  expect(queryByText('Carrot Cake')).toBeTruthy();

  // Type "apple" in search bar
  const input = getByPlaceholderText('Search recipes...');
  fireEvent.changeText(input, 'apple');

  // Only "Apple Pie" should be visible now
  expect(queryByText('Apple Pie')).toBeTruthy();
  expect(queryByText('Banana Bread')).toBeNull();
  expect(queryByText('Carrot Cake')).toBeNull();

  // Clear the search input
  fireEvent.changeText(input, '');

  // All recipes visible again
  expect(queryByText('Apple Pie')).toBeTruthy();
  expect(queryByText('Banana Bread')).toBeTruthy();
  expect(queryByText('Carrot Cake')).toBeTruthy();
});

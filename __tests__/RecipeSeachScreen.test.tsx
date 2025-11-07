import { fireEvent, render } from '@testing-library/react-native';
import RecipeSearchScreen from '../app/recipes';

test('displays all recipes initially and filters results on search input', () => {
  const { getByPlaceholderText, queryByText } = render(<RecipeSearchScreen />);


  expect(queryByText('Apple Pie')).toBeTruthy();
  expect(queryByText('Banana Bread')).toBeTruthy();
  expect(queryByText('Carrot Cake')).toBeTruthy();


  const input = getByPlaceholderText('Search recipes...');
  fireEvent.changeText(input, 'apple');


  expect(queryByText('Apple Pie')).toBeTruthy();
  expect(queryByText('Banana Bread')).toBeNull();
  expect(queryByText('Carrot Cake')).toBeNull();

  
  fireEvent.changeText(input, '');

  
  expect(queryByText('Apple Pie')).toBeTruthy();
  expect(queryByText('Banana Bread')).toBeTruthy();
  expect(queryByText('Carrot Cake')).toBeTruthy();
});

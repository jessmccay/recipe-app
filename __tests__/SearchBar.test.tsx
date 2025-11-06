import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SearchBar from '../app/SearchBar';

describe('SearchBar', () => {
  it('calls onChangeText with typed input', () => {
    const mockOnChange = jest.fn();
    const { getByPlaceholderText } = render(
      <SearchBar onChangeText={mockOnChange} placeholder="Search recipes" value="" />
    );
    const input = getByPlaceholderText('Search recipes');
    fireEvent.changeText(input, 'apple');
    expect(mockOnChange).toHaveBeenCalledWith('apple');
  });
});

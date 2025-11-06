import React from 'react';
import { TextInput, View, StyleSheet } from 'react-native';

interface SearchBarProps {
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ placeholder = 'Search recipes', value, onChangeText}) => {
    return (
        <View style={styles.container}>
          <TextInput
            style={styles.input}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            testID="search-input"
          />
        </View>
    );
};
   
const styles = StyleSheet.create({
    container: {
      margin: 8,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 8,
      backgroundColor: '#f0f0f0',
    },
    input: {
      fontSize: 16,
    },
  });

  export default SearchBar;
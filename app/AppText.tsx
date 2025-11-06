// AppText.tsx
import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';

export default function AppText(props: TextProps) {
  return (
    <Text {...props} style={[styles.text, props.style]}>
      {props.children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: '#fff', // default text color for dark background
    fontSize: 16,
    fontFamily: 'System'
  },
});

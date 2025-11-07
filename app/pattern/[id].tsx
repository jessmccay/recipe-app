import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import AppText from '../AppText';
import { View } from 'react-native';

function PatternDetail() {
  const { id } = useLocalSearchParams();

  return (
    <View>
      <AppText>Pattern ID: {id}</AppText>
    </View>
  );
}
export default PatternDetail;

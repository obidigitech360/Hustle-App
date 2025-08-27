import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function CustomButton({ title, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 10, backgroundColor: '#000' }}>
      <Text style={{ color: '#fff' }}>{title}</Text>
    </TouchableOpacity>
  );
}

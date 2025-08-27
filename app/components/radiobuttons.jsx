// RadioButton.js
import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';

const RadioButton = ({ label, isSelected, onPress }) => {
  return (
    <View className="flex-row items-center space-x-2">
      <TouchableOpacity
        className={`w-6 h-6 border-2 rounded-full flex items-center justify-center ${isSelected ? 'bg-white border-black' : 'bg-white border-black'}`}
        onPress={onPress}
      >
        {isSelected && <View className="w-4 h-4 rounded-full bg-[#03897B]" />}
      </TouchableOpacity>
      <Text className="text-black  text-sm font-Interbold">{label}</Text>
    </View>
  );
};

export default RadioButton;

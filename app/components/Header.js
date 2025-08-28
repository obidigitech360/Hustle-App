import React from 'react';
import { View, Text } from 'react-native';

const Header = ({ userName }) => {
  return (
    <View className="w-full bg-white p-4 shadow-sm">
      <Text className="text-xl font-semibold text-gray-800">
        Hello, {userName || 'User'}
      </Text>
    </View>
  );
};

export default Header;
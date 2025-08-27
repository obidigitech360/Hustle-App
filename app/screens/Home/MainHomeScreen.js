import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { clearAuth } from '../../utils/storage';

const HomeScreen = ({ navigation, authState, updateAuthState }) => {
  const handleLogout = async () => {
    try {
      await clearAuth();
      updateAuthState({
        loggedIn: false,
        isGuest: false
      });
      // Use replace instead of navigate
      navigation.replace('Welcome');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <View className="flex-1 justify-center items-center p-6 bg-white">
      <Text className="text-2xl font-bold mb-4">Welcome to Home Screen!</Text>
      
      <Text className="text-lg mb-8">
        {authState.isGuest ? 'You are in Guest Mode' : 'You are logged in'}
      </Text>
      
      <TouchableOpacity 
        className="w-full bg-red-500 py-3 rounded-lg"
        onPress={handleLogout}
      >
        <Text className="text-white text-center text-lg font-semibold">Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
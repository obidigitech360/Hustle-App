import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { clearAuth, getUserData } from '../../utils/storage';
import Header from '../../components/Header'; // Fixed the casing in the import

const HomeScreen = ({ navigation, authState, updateAuthState }) => {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await getUserData();
        if (userData && userData.name) {
          setUserName(userData.name);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    if (!authState.isGuest) {
      fetchUserData();
    }
  }, [authState.isGuest]);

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
    <View className="flex-1 bg-white">
      <Header userName={authState.isGuest ? 'Guest' : userName} />
      
      <View className="flex-1 justify-center items-center p-6">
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
    </View>
  );
};

export default HomeScreen;
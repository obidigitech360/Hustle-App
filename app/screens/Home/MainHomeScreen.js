import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { clearAuth, getUserData } from '../../utils/storage';
import Header from '../../components/Header';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = ({ navigation }) => {
  const [userName, setUserName] = useState('');
  const dispatch = useDispatch();
  
  const authState = useSelector(state => state.auth) || {
    isGuest: false,
    loggedIn: false
  };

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
      // Clear all stored auth data
      await clearAuth();
      
      // Clear welcome screen completion status
      await AsyncStorage.removeItem('@welcome_completed');
      
      // Dispatch logout action to Redux
      dispatch(logout());
      
      // Navigate to Welcome screen
      navigation.navigate('Welcome');
      
      // Reset navigation state to prevent going back
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const isGuest = authState?.isGuest || false;
  const displayName = isGuest ? 'Guest' : userName;

  return (
    <View className="flex-1 bg-white">
      <Header userName={displayName} />
      
      <View className="flex-1 justify-center items-center p-6">
        <Text className="text-2xl font-bold mb-4">Welcome to Home Screen!</Text>
        
        <Text className="text-lg mb-8">
          {isGuest ? 'You are in Guest Mode' : 'You are logged in'}
        </Text>
        
        <TouchableOpacity 
          className="w-full bg-red-500 py-3 rounded-lg"
          onPress={handleLogout}
          activeOpacity={0.7} // Add feedback when pressed
        >
          <Text className="text-white text-center text-lg font-semibold">
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeScreen;
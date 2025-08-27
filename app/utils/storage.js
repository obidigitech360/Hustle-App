import AsyncStorage from '@react-native-async-storage/async-storage';

export const setToken = async (token) => {
  await AsyncStorage.setItem('@auth_token', token);
};

export const getToken = async () => {
  return await AsyncStorage.getItem('@auth_token');
};

export const setGuest = async () => {
  await AsyncStorage.setItem('@guest_mode', 'true');
};

export const isGuest = async () => {
  const guest = await AsyncStorage.getItem('@guest_mode');
  return guest === 'true';
};

export const clearAuth = async () => {
  try {
    await AsyncStorage.multiRemove([
      '@auth_token', 
      '@guest_mode', 
      '@user_data', 
      '@welcome_completed'
    ]);
  } catch (error) {
    console.error('Error clearing auth data:', error);
    throw error;
  }
};

export const isLoggedIn = async () => {
  const token = await getToken();
  return !!token;
};

export const setUserData = async (userData) => {
  try {
    await AsyncStorage.setItem('@user_data', JSON.stringify(userData));
  } catch (error) {
    console.error('Error saving user data:', error);
  }
};

export const getUserData = async () => {
  try {
    const userData = await AsyncStorage.getItem('@user_data');
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

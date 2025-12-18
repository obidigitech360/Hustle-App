import AsyncStorage from '@react-native-async-storage/async-storage';

export const setToken = async (token) => {
  if (token) {
    await AsyncStorage.setItem('@auth_token', token);
  }
};

export const getToken = async () => {
  return await AsyncStorage.getItem('@auth_token');
};

export const setGuest = async () => {
  await AsyncStorage.multiSet([
    ['@guest_mode', 'true'],
    ['@welcome_completed', 'true']
  ]);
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
      '@welcome_completed',
      '@profile_image' // Add profile image storage
    ]);
  } catch (error) {
    console.error('Error clearing auth data:', error);
    throw error;
  }
};

export const isLoggedIn = async () => {
  try {
    const [token, userData] = await Promise.all([
      AsyncStorage.getItem('@auth_token'),
      AsyncStorage.getItem('@user_data')
    ]);
    return !!(token && userData);
  } catch (error) {
    console.error('Error checking login status:', error);
    return false;
  }
};

export const setUserData = async (userData) => {
  if (userData) {
    await AsyncStorage.multiSet([
      ['@user_data', JSON.stringify(userData)],
      ['@welcome_completed', 'true']
    ]);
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

// Add functions for profile image storage
export const setProfileImage = async (imageUri) => {
  if (imageUri) {
    await AsyncStorage.setItem('@profile_image', imageUri);
  }
};

export const getProfileImage = async () => {
  return await AsyncStorage.getItem('@profile_image');
};
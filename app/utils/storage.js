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
  await AsyncStorage.multiRemove(['@auth_token', '@guest_mode']);
};

export const isLoggedIn = async () => {
  const token = await getToken();
  return !!token;
};

// Add this new function to reset storage for testing
export const resetAuthStorage = async () => {
  await clearAuth();
  console.log('Storage cleared');
};
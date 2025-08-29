import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import { useFonts } from "expo-font";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Provider, useDispatch } from 'react-redux';
import { store } from './app/store/store';
import { setUser, setAuthState } from './app/store/authSlice';
import WelcomeScreen from './app/screens/Auth/WelcomeScreen';
import LoginScreen from './app/screens/Auth/LoginScreen';
import SignupScreen from './app/screens/Auth/SignupScreen';
import HomeScreen from './app/screens/Home/MainHomeScreen';
import { isLoggedIn, isGuest, getUserData } from './app/utils/storage';
import OTPVerificationScreen from './app/screens/Auth/Registration';
import ForgotPasswordScreen from './app/screens/Auth/ForgetpasswordScreen';

const Stack = createNativeStackNavigator();

function AppContent() {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState('Welcome');

  const [fontsLoaded] = useFonts({
    "Inter-Black": require("./assets/fonts/Inter_18pt-Black.ttf"),
    "Inter-Bold": require("./assets/fonts/Inter-Bold.ttf"),
    "Inter-Thin": require("./assets/fonts/Inter_18pt-Thin.ttf"),
    "Inter-ExtraBold": require("./assets/fonts/Inter_24pt-ExtraBold.ttf"),
    "Inter-ExtraLight": require("./assets/fonts/Inter_18pt-ExtraLight.ttf"),
    "Inter-Light": require("./assets/fonts/Inter_18pt-Light.ttf"),
    "Inter-Medium": require("./assets/fonts/Inter_24pt-Medium.ttf"),
    "Inter-Regular": require("./assets/fonts/Inter_18pt-Regular.ttf"),
    "Inter-SemiBold": require("./assets/fonts/Inter_18pt-SemiBold.ttf"),
    "Inter-Italic": require("./assets/fonts/Inter-Italic.ttf"),
  });

  useEffect(() => {
    const checkAuthState = async () => {
      try {
        const [loggedInStatus, guestMode, userData, welcomeCompleted] = await Promise.all([
          isLoggedIn(),
          isGuest(),
          getUserData(),
          AsyncStorage.getItem('@welcome_completed')
        ]);

        // If user data exists or guest mode is active
        if (userData || guestMode) {
          if (userData) {
            dispatch(setUser(userData));
          }
          
          dispatch(setAuthState({
            loggedIn: true,
            isGuest: guestMode,
            hasCompletedWelcome: true
          }));
          
          setInitialRoute('Home');
        }
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthState();
  }, [dispatch]);

  if (!fontsLoaded || isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#6200EE" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{
          headerShown: false
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function WrappedApp() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default WrappedApp;
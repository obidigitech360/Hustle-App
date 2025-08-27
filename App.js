import React, { useEffect, useRef, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { useFonts } from "expo-font";
import AsyncStorage from '@react-native-async-storage/async-storage';
import WelcomeScreen from './app/screens/Auth/WelcomeScreen';
import LoginScreen from './app/screens/Auth/LoginScreen';
import SignupScreen from './app/screens/Auth/SignupScreen';
import HomeScreen from './app/screens/Home/MainHomeScreen';
import { isLoggedIn, isGuest, resetAuthStorage, getUserData } from './app/utils/storage';
import OTPVerificationScreen from './app/screens/Auth/Registration';
import ForgotPasswordScreen from './app/screens/Auth/ForgetpasswordScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  // Fonts configuration
  const [fontsLoaded, error] = useFonts({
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

  const [fontLoader, setFontLoader] = useState(true);
  const [authLoader, setAuthLoader] = useState(true);
  const [authState, setAuthState] = useState({
    loggedIn: false,
    isGuest: false,
    hasCompletedWelcome: false // New state to track welcome screen completion
  });

  // Font loading effect
  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded) {
      setTimeout(() => setFontLoader(false), 3000);
    }
  }, [fontsLoaded, error]);

  // Auth check effect
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const [loggedIn, guestMode, userData, welcomeCompleted] = await Promise.all([
          isLoggedIn(),
          isGuest(),
          getUserData(),
          AsyncStorage.getItem('@welcome_completed')
        ]);
        
        console.log('Auth check - LoggedIn:', loggedIn, 'GuestMode:', guestMode, 'WelcomeCompleted:', welcomeCompleted);
        
        setAuthState({
          loggedIn: loggedIn || guestMode,
          isGuest: guestMode,
          hasCompletedWelcome: !!welcomeCompleted || !!userData // Mark welcome as completed if user data exists
        });
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        setAuthLoader(false);
      }
    };

    checkAuth();
  }, []);

  // Loading screen
  if (fontLoader || !fontsLoaded || authLoader) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200EE" />
      </View>
    );
  }

  // Update auth state function with welcome screen tracking
  const updateAuthState = async (newState) => {
    if (newState.loggedIn) {
      // Mark welcome as completed when user logs in
      await AsyncStorage.setItem('@welcome_completed', 'true');
      newState.hasCompletedWelcome = true;
    }
    setAuthState(prevState => ({
      ...prevState,
      ...newState
    }));
  };

  // Determine initial route
  const getInitialRoute = () => {
    if (authState.loggedIn) return "Home";
    if (authState.hasCompletedWelcome) return "Login";
    return "Welcome";
  };

  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ headerShown: false }}
        initialRouteName={getInitialRoute()}
      >
        {!authState.hasCompletedWelcome && (
          <Stack.Screen name="Welcome">
            {(props) => <WelcomeScreen {...props} updateAuthState={updateAuthState} />}
          </Stack.Screen>
        )}
        
        <Stack.Screen name="Login">
          {(props) => <LoginScreen {...props} updateAuthState={updateAuthState} />}
        </Stack.Screen>
        
        <Stack.Screen name="Signup">
          {(props) => <SignupScreen {...props} updateAuthState={updateAuthState} />}
        </Stack.Screen>
        
        <Stack.Screen 
          name="OTPVerification" 
          component={OTPVerificationScreen} 
        />
        
        <Stack.Screen 
          name="ForgotPassword" 
          component={ForgotPasswordScreen} 
        />
        
        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen 
              {...props} 
              authState={authState} 
              updateAuthState={updateAuthState} 
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
});
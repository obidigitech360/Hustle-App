import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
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
  const [authState, setLocalAuthState] = useState({
    loggedIn: false,
    isGuest: false,
    hasCompletedWelcome: false
  });

  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded) {
      setTimeout(() => setFontLoader(false), 3000);
    }
  }, [fontsLoaded, error]);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const [loggedInStatus, guestMode, userData, welcomeCompleted] = await Promise.all([
          isLoggedIn(),
          isGuest(),
          getUserData(),
          AsyncStorage.getItem('@welcome_completed')
        ]);
        
        if (userData) {
          dispatch(setUser(userData));
          dispatch(setAuthState({
            loggedIn: true,
            isGuest: guestMode,
            hasCompletedWelcome: true
          }));
        }

        setLocalAuthState({
          loggedIn: loggedInStatus || guestMode,
          isGuest: guestMode,
          hasCompletedWelcome: !!welcomeCompleted || !!userData
        });
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        setAuthLoader(false);
      }
    };

    checkAuth();
  }, [dispatch]);

  const updateAuthState = async (newState) => {
    if (newState.loggedIn) {
      await AsyncStorage.setItem('@welcome_completed', 'true');
      newState.hasCompletedWelcome = true;
    }
    
    setLocalAuthState(prevState => ({
      ...prevState,
      ...newState
    }));
    
    dispatch(setAuthState(newState));
  };

  if (fontLoader || !fontsLoaded || authLoader) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200EE" />
      </View>
    );
  }

  return (
    <NavigationContainer>
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        // Prevent going back to Welcome screen when logged in
        gestureEnabled: false 
      }}
    >
      <Stack.Screen 
        name="Welcome"
        options={{ 
          // Prevent going back
          gestureEnabled: false
        }}
      >
        {(props) => (
          <WelcomeScreen 
            {...props} 
            updateAuthState={updateAuthState} 
          />
        )}
      </Stack.Screen>
      
      <Stack.Screen 
        name="Login"
        options={{
          // Allow going back to Welcome
          gestureEnabled: true
        }}
      >
        {(props) => (
          <LoginScreen 
            {...props} 
            updateAuthState={updateAuthState} 
          />
        )}
      </Stack.Screen>
      
      <Stack.Screen 
        name="Signup"
        options={{
          // Allow going back to Welcome
          gestureEnabled: true
        }}
      >
        {(props) => (
          <SignupScreen 
            {...props} 
            updateAuthState={updateAuthState} 
          />
        )}
      </Stack.Screen>
      
      <Stack.Screen 
        name="OTPVerification" 
        component={OTPVerificationScreen}
        options={{
          // Allow going back
          gestureEnabled: true
        }}
      />
      
      <Stack.Screen 
        name="ForgotPassword" 
        component={ForgotPasswordScreen}
        options={{
          // Allow going back
          gestureEnabled: true
        }}
      />
      
      <Stack.Screen 
        name="Home"
        options={{ 
          // Prevent going back when logged in
          gestureEnabled: false
        }}
      >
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

function WrappedApp() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default WrappedApp;

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
});
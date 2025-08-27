import React, { useEffect,useRef, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View,StyleSheet } from 'react-native';
import { useFonts } from "expo-font";
import WelcomeScreen from './app/screens/Auth/WelcomeScreen';
import LoginScreen from './app/screens/Auth/LoginScreen';
import SignupScreen from './app/screens/Auth/SignupScreen';
import HomeScreen from './app/screens/Home/MainHomeScreen';
import { isLoggedIn, isGuest, resetAuthStorage } from './app/utils/storage';
import OTPVerificationScreen from './app/screens/Auth/Registration';
import ForgotPasswordScreen from './app/screens/Auth/ForgetpasswordScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  // Move ALL hooks to top unconditionally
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
    isGuest: false
  });

  // Font loading effect
  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded) {
      setTimeout(() => setFontLoader(false), 3000);
    }
  }, [fontsLoaded, error]);

  // Auth check effect (only one)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const [loggedIn, guestMode] = await Promise.all([
          isLoggedIn(),
          isGuest()
        ]);
        
        console.log('Auth check - LoggedIn:', loggedIn, 'GuestMode:', guestMode);
        
        setAuthState({
          loggedIn: loggedIn || guestMode,
          isGuest: guestMode
        });
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        setAuthLoader(false);
      }
    };

    checkAuth();
  }, []);

  // Combined loading check
  if (fontLoader || !fontsLoaded || authLoader) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200EE" />
      </View>
    );
  }

  // Update auth state function
  const updateAuthState = (newState) => {
    setAuthState(newState);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ headerShown: false }}
        initialRouteName={authState.loggedIn ? "Home" : "Welcome"}
      >
        <Stack.Screen name="Welcome">
          {(props) => <WelcomeScreen {...props} updateAuthState={updateAuthState} />}
        </Stack.Screen>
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
<Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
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

// Helper function to get token
const getToken = async () => {
  return await AsyncStorage.getItem('@auth_token');
};
const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
});

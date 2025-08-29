import React, { useState, useRef } from 'react';
import { View, TextInput, TouchableOpacity, Text, Image, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { setToken, setUserData } from '../../utils/storage';
import { StyleSheet } from "react-native";
import { useDispatch } from 'react-redux'; // Add this
import { setUser, setAuthState } from '../../store/authSlice'; // Add this
const LoginScreen = ({ navigation, updateAuthState }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const dispatch = useDispatch();
  const [error, setError] = useState('');
  const [showResetFlow, setShowResetFlow] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [newPassword, setNewPassword] = useState({ password: '', confirm: '' });
  const [resetToken, setResetToken] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const otpInputs = useRef([]);

// Inside handleLogin function in LoginScreen.js

// Inside handleLogin function in LoginScreen.js

const handleLogin = async () => {
  if (!credentials.email || !credentials.password) {
    setError('Please enter both email and password');
    return;
  }

  try {
    const response = await fetch('http://192.168.18.108:5000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password
      })
    });

    const data = await response.json();

    if (response.ok) {
      // Store user data and token
      await Promise.all([
        setUserData(data.user),
        setToken(data.token),
        AsyncStorage.setItem('@welcome_completed', 'true')
      ]);
      
      // Update Redux store
      dispatch(setUser(data.user));
      dispatch(setAuthState({
        loggedIn: true,
        isGuest: false,
        hasCompletedWelcome: true
      }));

      // Use replace to prevent going back
      navigation.replace('Home');
    } else {
      throw new Error(data.message || 'Login failed');
    }
  } catch (err) {
    console.error('Login error:', err);
    setError(err.message || 'Login failed. Please try again.');
  }
};
  const handlePasswordResetRequest = async () => {
    if (!credentials.email) {
      setError('Please enter your email');
      return;
    }

    try {
      const response = await fetch('http://192.168.18.108:5000/request-password-reset', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: credentials.email
        })
      });

      const data = await response.json();

      if (response.ok) {
        setShowResetFlow(true);
        setResetMessage(data.message || 'OTP sent to your email');
      } else {
        throw new Error(data.message || 'Failed to send OTP');
      }
    } catch (err) {
      console.error('Reset request error:', err);
      setError(err.message || 'Failed to send OTP');
    }
  };

  const verifyOTP = async () => {
    const otpCode = otp.join('');
    
    if (otpCode.length !== 4) {
      setError('Please enter a valid 4-digit OTP');
      return;
    }

    try {
      const response = await fetch('http://192.168.18.108:5000/verify-reset-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: credentials.email,
          otp: otpCode
        })
      });

      const data = await response.json();

      if (response.ok) {
        setResetToken(data.resetToken);
        setResetMessage('OTP verified. Set new password');
      } else {
        throw new Error(data.message || 'OTP verification failed');
      }
    } catch (err) {
      console.error('OTP error:', err);
      setError(err.message || 'Invalid OTP');
    }
  };

  const handlePasswordReset = async () => {
    if (newPassword.password !== newPassword.confirm) {
      setError('Passwords do not match');
      return;
    }

    if (newPassword.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      const response = await fetch('http://192.168.18.108:5000/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resetToken,
          newPassword: newPassword.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setResetMessage('Password reset successful!');
        setTimeout(() => {
          setShowResetFlow(false);
          setResetToken('');
          setNewPassword({ password: '', confirm: '' });
          setOtp(['', '', '', '']);
        }, 2000);
      } else {
        throw new Error(data.message || 'Password reset failed');
      }
    } catch (err) {
      console.error('Reset error:', err);
      setError(err.message || 'Password reset failed');
    }
  };

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      otpInputs.current[index + 1].focus();
    }
  };

  const renderResetPasswordFlow = () => (
    <View className="mt-4">
      <Text className="text-lg  font-Interbold mb-4 text-center text-black">Reset Password</Text>
      
      {resetMessage ? (
        <Text className={`text-center mb-4 ${resetMessage.includes('successful') ? 'text-green-500' : 'text-blue-500'} text-black`}>
          {resetMessage}
        </Text>
      ) : null}

      {!resetToken ? (
        <>
          <Text className="mb-2 text-black">Enter 4-digit OTP sent to your email:</Text>
          <View className="flex-row justify-between mb-4">
            {[0, 1, 2, 3].map((index) => (
              <View
                key={index}
                className="w-16 h-16 bg-[#102640] rounded-lg justify-center items-center shadow-md"
              >
                <TextInput
                  ref={(ref) => (otpInputs.current[index] = ref)}
                  className="text-xl  font-Interbold text-white text-center w-full h-full"
                  keyboardType="numeric"
                  maxLength={1}
                  value={otp[index]}
                  onChangeText={(value) => handleOtpChange(value, index)}
                />
              </View>
            ))}
          </View>
          
          <TouchableOpacity
            className="w-full bg-[#FDBB26] py-3 rounded-lg mb-2 shadow-md"
            onPress={verifyOTP}
          >
            <Text className="text-black text-center font-semibold">Verify OTP</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <View className="w-full h-14 bg-[#102640] rounded-lg mb-4 flex-row items-center px-4 shadow-md">
            <TextInput
              placeholder="New Password"
              placeholderTextColor="#aaa"
              secureTextEntry={!passwordVisible}
              value={newPassword.password}
              onChangeText={(text) => setNewPassword({...newPassword, password: text})}
              className="flex-1 text-white  font-Interbold h-full"
            />
            <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
              <MaterialCommunityIcons
                name={passwordVisible ? "eye-off" : "eye"}
                size={24}
                color="white"
              />
            </TouchableOpacity>
          </View>
          
          <View className="w-full h-14 bg-[#102640] rounded-lg mb-6 flex-row items-center px-4 shadow-md">
            <TextInput
              placeholder="Confirm New Password"
              placeholderTextColor="#aaa"
              secureTextEntry={!passwordVisible}
              value={newPassword.confirm}
              onChangeText={(text) => setNewPassword({...newPassword, confirm: text})}
              className="flex-1 text-white  font-Interbold h-full"
            />
            <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
              <MaterialCommunityIcons
                name={passwordVisible ? "eye-off" : "eye"}
                size={24}
                color="white"
              />
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity
            className="w-full bg-[#FDBB26] py-3 rounded-lg mb-4 shadow-md"
            onPress={handlePasswordReset}
          >
            <Text className="text-black text-center font-semibold">Reset Password</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity
        className="w-full bg-gray-300 py-3 rounded-lg"
        onPress={() => {
          setShowResetFlow(false);
          setOtp(['', '', '', '']);
        }}
      >
        <Text className="text-gray-700 text-center">Cancel Reset</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-[#f3f5f5]">
      <View className="flex-1 justify-center p-6">
        {/* App Logo */}
        <Image
          source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1754746601/MyHustleApp_Primary_Logo_upi120.png' }}
          className="w-[130px] h-[33px] mb-8 self-end"
          resizeMode="contain"
        />
          {/* Register / Sign Up Button */}
          <TouchableOpacity
   
            onPress={() => navigation.navigate('Signup')}

          >
            <Text className="text-white text-lg font-Interbold">Register / Sign Up</Text>
          </TouchableOpacity>
        <View className="w-full mb-12">
          <Text className=" font-Interbold text-black text-2xl">Welcome back!</Text>
          <Text className="text-black">Please Log in to continue</Text>
        </View>

        <Text className="text-black text-2xl  font-Interbold text-left mb-7">
        Hustlin’
        </Text>
        
        {error ? (
          <Text className="text-red-500 mb-4 text-center">{error}</Text>
        ) : null}
        
        <View className="w-full relative mb-1">
        <View className="flex-row items-center w-full h-16 rounded-lg mb-4 bg-[#102640] shadow-md px-2">
            <TextInput
              placeholder="Enter Email address"
              style={styles.input}
              value={credentials.email}
              onChangeText={text => setCredentials({...credentials, email: text})}
              className="flex-1 text-lg font-Interbold  h-full text-white"
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="white" // Placeholder text color
            />
          </View>
        </View>
        
        {!showResetFlow && (
          <>
            <View className="w-full relative mb-1">
            <View className="flex-row font-Interbold items-center w-full h-16 rounded-lg mb-4 bg-[#102640] shadow-md px-2">
                <TextInput
                  placeholder="Enter Password"
                  style={styles.input}
                  secureTextEntry={!passwordVisible}
                  value={credentials.password}
                  onChangeText={text => setCredentials({...credentials, password: text})}
                  className="flex-1 text-lg font-Interbold h-full text-white"
                  placeholderTextColor="white"
                />
                <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                  <MaterialCommunityIcons
                    name={passwordVisible ? "eye-off" : "eye"}
                    size={24}
                    color="white"
                  />
                </TouchableOpacity>
              </View>
            </View>
            
            <TouchableOpacity 
              className="w-full bg-[#FDBB26] mt-4 h-14 rounded-lg mb-4 justify-center shadow-md"
              onPress={handleLogin}
            >
              <Text className="text-white text-center font-Interbold  text-lg font-semibold ml-5">Continue</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              className="mb-4"
              onPress={() => navigation.navigate('ForgotPassword')}
            >
              <Text className="text-black text-left font-Inmedium">Forgot Your Password?</Text>
            </TouchableOpacity>
          </>
        )}

        {showResetFlow && renderResetPasswordFlow()}


        <Text className="text-black mt-3 text-xl text-left self-start  font-Interbold">
          By {"\n"}
          <Text className=" font-Interbold">Myhustle</Text>
        </Text>
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  // Container style for input fields
  inputContainer: {
    width: "100%",
    height: 60,
    borderRadius: 8,
    marginBottom: 16,
    justifyContent: "center",
    alignItems: "flex-start",
    backgroundColor: "#102640",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  // Style for TextInput fields
  input: {
    width: "100%",
    height: 60,
    color: "white",
    fontSize: 18,
    paddingHorizontal: 16,
    backgroundColor: "#102640",
    borderRadius: 8,
    fontFamily:'Inter-Bold',
  },
  // Style for error messages
  errorText: {
    color: "red",
    marginTop: -15,
    marginBottom: 5,
  },
  boldPlaceholder: {
    fontWeight: 'bold'
  },
  // Style for the Login button
  button: {
    width: "100%",
    height: 62,
    backgroundColor: "#FDBB26",
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 5,
    justifyContent: "center",
    alignItems: "start",
  },
});
export default LoginScreen;
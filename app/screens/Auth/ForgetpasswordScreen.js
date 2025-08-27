import React, { useState, useRef } from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet, Image, ScrollView } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SafeAreaView } from "react-native-safe-area-context";

const ForgotPasswordScreen = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [passwords, setPasswords] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [resetToken, setResetToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const otpInputs = useRef([]);

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    if (value && index < 3) {
      otpInputs.current[index + 1].focus();
    }
    
    if (index === 3 && value) {
      handleVerifyOTP();
    }
  };

  const handleSendOTP = async () => {
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://192.168.18.108:5000/request-password-reset', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email })
      });

      const data = await response.json();
      
      if (response.ok) {
        setStep(2);
      } else {
        throw new Error(data.message || 'Failed to send OTP');
      }
    } catch (err) {
      console.error('OTP request error:', err);
      setError(err.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://192.168.18.108:5000/request-password-reset', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email })
      });

      const data = await response.json();
      
      if (response.ok) {
        Alert.alert('OTP Resent', 'New OTP has been sent to your email');
      } else {
        throw new Error(data.message || 'Failed to resend OTP');
      }
    } catch (err) {
      console.error('Resend OTP error:', err);
      setError(err.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    const otpCode = otp.join('');


    setLoading(true);
    try {
      const response = await fetch('http://192.168.18.108:5000/verify-reset-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          otp: otpCode
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setResetToken(data.resetToken);
        setStep(3);
      } else {
        throw new Error(data.message || 'OTP verification failed');
      }
    } catch (err) {
      console.error('OTP verification error:', err);
      setError(err.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (passwords.newPassword !== passwords.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (passwords.newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://192.168.18.108:5000/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resetToken,
          newPassword: passwords.newPassword
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        Alert.alert(
          'Success', 
          'Your password has been reset successfully!',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else {
        throw new Error(data.message || 'Password reset failed');
      }
    } catch (err) {
      console.error('Reset password error:', err);
      setError(err.message || 'Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View className="w-full">
            <View className="w-full mb-6">
              <Text className="text-black text-2xl font-Interbold mb-2 text-left">
                Reset Password
              </Text>
              <Text className="text-black font-Inmedium text-base text-left">
                Please enter your email address. We'll send you an OTP to reset your password.
              </Text>
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Email"
                placeholderTextColor="white"
                value={email}
                onChangeText={setEmail}
                style={styles.inputField}
                keyboardType="email-address"
                autoCapitalize="none"
                autoFocus
              />
            </View>
            
            <TouchableOpacity 
              style={styles.mainButton}
              onPress={handleSendOTP}
              disabled={loading}
            >
              <Text className="font-Interboldtext-lg text-white">
                {loading ? 'Sending...' : 'Continue'}
              </Text>
            </TouchableOpacity>
          </View>
        );
      
      case 2:
        return (
          <View className="w-full">
            <View className="w-full mb-6">
              <Text className="text-black text-[20px] font-Interbold mb-2 text-left">
              Recover password
              </Text>
             
              <Text className="text-black text-[20px] font-Interbold mb-2 text-left">
              Get One - Time- Password (OTP)
              </Text>
              <Text className="text-black text-[12px] font-Inmedium text-base text-left mt-4">
              Please enter 4-digit code sent to your  email or SMS
              </Text>
            </View>
            
            <View className="flex-row justify-between w-full max-w-[350px] mx-auto mb-8">
              {[0, 1, 2, 3].map((index) => (
                <View
                  key={index}
                  style={styles.otpBox}
                >
                  <TextInput
                    ref={(ref) => (otpInputs.current[index] = ref)}
                    className="text-xl font-Interbold text-white text-center"
                    style={{ width: '100%', height: '100%' }}
                    keyboardType="numeric"
                    maxLength={1}
                    value={otp[index]}
                    onChangeText={(value) => handleOtpChange(value, index)}
                    autoFocus={index === 0}
                  />
                </View>
              ))}
            </View>
            <TouchableOpacity
              onPress={handleResendOTP}
              disabled={loading}
              className="mt-1 w-full"
            >
              <Text className="text-black text-left text-sm font-Inmedium">
                If you didn't receive the code{' '}
                <Text className="underline font-Interbold">
                  {loading ? 'Sending...' : 'Resend'}
                </Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
            className="mt-4"
              style={styles.mainButton}
              onPress={handleVerifyOTP}
              disabled={loading}
            >
              <Text className="font-Interboldtext-lg text-white">
                {loading ? 'Verifying...' : 'Continue'}
              </Text>
            </TouchableOpacity>
            
     
          </View>
        );
      
      case 3:
        return (
          <View className="w-full">
            <View className="w-full mb-6">
            <Text className="text-black text-[20px] font-Interbold  mb-2 text-left">
            Reset Password
              </Text>
              <Text className="text-black text-[20px] font-Interbold mb-2 text-left">
              Enter new password
              </Text>
              <Text className="text-black text-base  font-Inmedium text-left mt-2">
                Your new password must be different from previously used passwords
              </Text>
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="New Password"
                placeholderTextColor="white"
                secureTextEntry={!passwordVisible}
                value={passwords.newPassword}
                onChangeText={text => setPasswords({...passwords, newPassword: text})}
                style={styles.inputField}
                autoFocus
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setPasswordVisible(!passwordVisible)}
              >
                <Feather
                  name={passwordVisible ? "eye-off" : "eye"}
                  size={24}
                  color="white"
                />
              </TouchableOpacity>
            </View>
            
            {passwords.newPassword && passwords.newPassword.length < 6 && (
              <Text style={styles.errorText}>Password must be at least 6 characters long</Text>
            )}
            
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Confirm New Password"
                placeholderTextColor="white"
                secureTextEntry={!passwordVisible}
                value={passwords.confirmPassword}
                onChangeText={text => setPasswords({...passwords, confirmPassword: text})}
                style={styles.inputField}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setPasswordVisible(!passwordVisible)}
              >
                <Feather
                  name={passwordVisible ? "eye-off" : "eye"}
                  size={24}
                  color="white"
                />
              </TouchableOpacity>
            </View>
            
            {passwords.confirmPassword && passwords.newPassword !== passwords.confirmPassword && (
              <Text style={styles.errorText}>Passwords do not match</Text>
            )}
            
            <TouchableOpacity 
              style={styles.mainButton}
              onPress={handleResetPassword}
              disabled={loading}
            >
              <Text className="font-Interbold text-lg text-white">
                {loading ? 'Updating...' : 'Continue'}
              </Text>
            </TouchableOpacity>
          </View>
        );
      
      default:
        return null;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f3f5f5]">
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <View className="flex-1 justify-center items-center px-6 py-8">
          {/* Logo */}
          <Image
            source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1754746601/MyHustleApp_Primary_Logo_upi120.png' }}
            className="w-[130px] h-[33px] mb-8 self-end"
            resizeMode="contain"
          />
          
          {error ? (
            <Text className="text-red-500 text-sm mb-4 text-center w-full">{error}</Text>
          ) : null}
          
          {renderStep()}
          
          {/* Footer */}
          <Text className="text-black mt-8 text-lg text-left self-start">
            By {"\n"}
            <Text className="font-Interbold">Myhustle</Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    width: "100%",
    height: 60,
    borderRadius: 8,
    marginBottom: 16,
    justifyContent: "center",
    alignItems: "flex-start",
    fontFamily:'Inter-bold',
    backgroundColor: "#102640",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  inputField: {
    width: "100%",
    color: "white",
    height: 60,
    fontSize: 18,
    paddingHorizontal: 16,
    paddingRight: 50,
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    top: 16,
  },
  errorText: {
    color: "red",
    fontSize: 14,
    marginTop: -10,
    marginBottom: 10,
    textAlign: "left",
    width: '100%',
  },
  mainButton: {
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpBox: {
    width: 80,
    height: 64,
    backgroundColor: "#102640",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
  },
});

export default ForgotPasswordScreen;
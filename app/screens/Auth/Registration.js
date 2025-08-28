import React, { useState, useRef } from 'react';
import { 
  View, TextInput, TouchableOpacity, Text, Image, ScrollView, 
  SafeAreaView, Modal, Clipboard, Alert 
} from 'react-native';
import { useDispatch } from 'react-redux';
import { setUser, setAuthState } from '../../store/authSlice';
import { setToken, setUserData } from '../../utils/storage';

const OTPVerificationScreen = ({ route, navigation }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [verifiedUser, setVerifiedUser] = useState(null);
  const { email } = route.params;
  const otpInputsRef = useRef([]);
  const dispatch = useDispatch();
// In the handleVerify function
const handleVerify = async () => {
  try {
    setLoading(true);
    const otpCode = otp.join('');

    const response = await fetch('http://192.168.18.108:5000/verify-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, otp: otpCode }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Verification failed');
    }

    const data = await response.json();
    setVerifiedUser(data.user);
    
    // Store user data and token
    await Promise.all([
      setToken(data.token),
      setUserData(data.user),
      AsyncStorage.setItem('@welcome_completed', 'true')
    ]);
    
    // Update Redux store
    dispatch(setUser(data.user));
    dispatch(setAuthState({
      loggedIn: true,
      isGuest: false,
      hasCompletedWelcome: true
    }));

    setShowSuccessModal(true);
  } catch (err) {
    setError(err.message || 'Please try again.');
  } finally {
    setLoading(false);
  }
};
  const handleResendOtp = async () => {
    try {
      setLoading(true);
      await fetch('http://192.168.18.108:5000/resend-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      Alert.alert('OTP Resent', 'New OTP has been sent to your email');
    } catch (err) {
      setError('Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    if (value && index < 3) {
      otpInputsRef.current[index + 1].focus();
    }
  };

  const copyUserId = () => {
    if (verifiedUser?.frontend_id) {
      Clipboard.setString(verifiedUser.frontend_id);
      Alert.alert('Copied!', 'User ID copied to clipboard');
    }
  };

  const handleContinueToHome = () => {
    setShowSuccessModal(false);
    navigation.replace('Home');
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f3f5f5]">
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <View className="flex-1 justify-center items-center p-6">
          {/* Logo */}
          <Image
            source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1754746601/MyHustleApp_Primary_Logo_upi120.png' }}
            className="w-[130px] h-[33px] mb-8 self-end"
            resizeMode="contain"
          />
          
          {error ? (
            <Text className="text-red-500 text-sm mb-4 text-center w-full">
              {error}
            </Text>
          ) : null}
          
          <View className="w-full">
            <View className="w-full mb-6">
              <Text className="text-black text-xl font-bold mb-2 text-left">
                Recover password
              </Text>
              <Text className="text-black text-xl font-bold mb-2 text-left">
                Get One-Time Password (OTP)
              </Text>
              <Text className="text-black text-xs font-medium text-left mt-4">
                Please enter 4-digit code sent to your email or SMS
              </Text>
            </View>
            
            <View className="flex-row justify-between w-full max-w-[350px] mb-8 self-center">
              {[0, 1, 2, 3].map((index) => (
                <View key={index} className="w-20 h-16 bg-[#102640] rounded-lg justify-center items-center shadow shadow-black shadow-opacity-50 shadow-offset-[0,4px] shadow-radius-6">
                  <TextInput
                    ref={(ref) => (otpInputsRef.current[index] = ref)}
                    className="text-white text-2xl font-bold text-center w-full h-full"
                    keyboardType="numeric"
                    maxLength={1}
                    value={otp[index]}
                    onChangeText={(value) => handleOtpChange(value, index)}
                    selectTextOnFocus
                    autoFocus={index === 0}
                  />
                </View>
              ))}
            </View>
            
            <TouchableOpacity 
              className={`w-full h-16 bg-[#FDBB26] rounded-lg mb-4 shadow shadow-black shadow-opacity-60 shadow-offset-[0,5px] shadow-radius-12 justify-center items-center ${loading ? 'opacity-70' : ''}`}
              onPress={handleVerify}
              disabled={loading}
            >
              <Text className="text-white font-bold text-lg">
                {loading ? 'Verifying...' : 'Continue'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={handleResendOtp} 
              disabled={loading}
              className="mt-4 w-full"
            >
              <Text className="text-black text-sm font-medium text-left">
                If you didn't receive the code{' '}
                <Text className={`font-bold underline ${loading ? 'opacity-70' : ''}`}>
                  {loading ? 'Sending...' : 'Resend'}
                </Text>
              </Text>
            </TouchableOpacity>
          </View>
          
          {/* Footer */}
          <Text className="text-black mt-8 text-left self-start text-lg">
            By {"\n"}
            <Text className="font-bold">Myhustle</Text>
          </Text>
        </View>
      </ScrollView>

      {/* Success Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showSuccessModal}
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/80">
          <View className="bg-white rounded-xl w-[90%] max-w-md p-6 mx-4">
            <Text className="font-Interbold text-[16px] text-[#102640] text-center mb-4">
              🎉 Registration Successful!
            </Text>

            <Text className="text-base text-gray-700 text-center mb-6 font-Inmedium">
            Thank you for registering with Myhustle
            </Text>

            <View className=" p-4 rounded-lg mb-6">
              <Text className="font-Inmedium text-[12px] text-center mb-2">
                Your Unique User ID:
              </Text>
              <View className="flex-row justify-between spa items-center">
              <Image
            source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1755540443/MyHustle_Stacked_Logo_copy_1_ohhflg.png' }}
            className="w-[27px] h-[25px] "
            resizeMode="contain"
          />
                <Text className="font-Interbold text-[14px] text-center ">
                  {verifiedUser?.frontend_id || 'N/A'}
                </Text>
                <TouchableOpacity
                  onPress={copyUserId}
                  className="bg-[#EEB527] px-4 py-2 rounded-lg"
                >
                  <Text className="text-white font-Inmedium">Copy</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleContinueToHome}
              className="bg-[#102640] rounded-lg p-4 w-full items-center"
            >
              <Text className="text-white font-bold text-lg">
                Continue to Home
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default OTPVerificationScreen;
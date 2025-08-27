import React, { useState } from 'react';
import { 
  SafeAreaView, 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Linking,
  ActivityIndicator
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { setGuest } from '../../utils/storage';

const WelcomeScreen = ({ navigation, updateAuthState }) => {
  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleGuestMode = async () => {
    setIsLoading(true);
    try {
      await setGuest();
      updateAuthState({
        loggedIn: true,
        isGuest: true
      });
      navigation.replace('Home');
    } catch (error) {
      console.error('Guest mode error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAgree = () => {
    setIsChecked(!isChecked);
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-[#f3f5f5]">
        <ActivityIndicator size="large" color="#155528" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#f3f5f5]">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 justify-center items-center px-6 sm:px-8 md:px-10">
          {/* Logo */}
          <Image
            source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1754746601/MyHustleApp_Primary_Logo_upi120.png' }}
            className="w-[101px] h-[33px] mb-8 sm:mb-12 md:mb-16 self-end"
            resizeMode="contain"
          />

          {/* Welcome Text */}
          <View className="w-full mb-12 sm:mb-16 md:mb-24">
            <Text className="font-Interbold text-black text-2xl">Welcome!</Text>
            <Text className="font-Inmedium text-black">
              Please Sign up / Log in to continue
            </Text>
          </View>

          {/* Register / Sign Up Button */}
          <TouchableOpacity
            className={`w-full h-14 rounded-lg mb-4 justify-center items-start px-3 
              ${isChecked ? 'bg-[#102640] shadow-lg shadow-black/70' : 'bg-[#102640]/50'}`}
            onPress={() => navigation.navigate('Signup')}
            disabled={!isChecked}
          >
            <Text className="text-white text-lg font-Interbold">Register / Sign Up</Text>
          </TouchableOpacity>

          {/* Log In Button */}
          <TouchableOpacity
            className={`w-full h-14 rounded-lg mb-4 justify-center items-start px-3 
              ${isChecked ? 'bg-[#FDBB26] shadow-lg shadow-black/70' : 'bg-[#FDBB26]/50'}`}
            onPress={() => navigation.navigate('Login')}
            disabled={!isChecked}
          >
            <Text className="text-white text-lg font-Interbold">Log In</Text>
          </TouchableOpacity>

          {/* Guest Account Button */}
          <TouchableOpacity
            className="w-full h-14 bg-[#e3e3e3] rounded-lg mb-4 justify-center items-start px-3 shadow-lg shadow-black/70"
            onPress={handleGuestMode}
          >
            <Text className="text-black text-lg font-Interbold">Guest Account</Text>
          </TouchableOpacity>

          {/* Terms and Conditions */}
          <View className="flex-row items-start mb-6 sm:mb-8 md:mb-10 w-full mt-2">
            <TouchableOpacity onPress={handleAgree} className="pt-1">
              <MaterialCommunityIcons
                name={isChecked ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                size={25}
                color={isChecked ? "#102640" : "#102640"}
                style={{ marginRight: 8 }}
              />
            </TouchableOpacity>

            <View className="flex-1 flex-row flex-wrap items-center">
              <Text className="text-black text-xs font-Inter">
                By selecting Agree and Continue, I agree to{" "}
              </Text>

              <TouchableOpacity
             
              >
                <Text className="text-black text-xs font-Inter underline">
                  Terms of Service
                </Text>
              </TouchableOpacity>

              <Text className="text-black text-xs font-Inter">{" "}and{" "}</Text>

              <TouchableOpacity
             
              >
                <Text className="text-black text-xs font-Inter underline">
                  Privacy Policy
                </Text>
              </TouchableOpacity>

              {!isChecked && <Text className="text-red-500 text-xs"> *</Text>}
            </View>
          </View>

          {/* Footer */}
          <Text className="self-start text-lg font-Inmedium text-black mt-10">
            By {"\n"}
            <Text className="self-start text-lg font-Interbold text-black">
            Myhustle
            </Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WelcomeScreen;
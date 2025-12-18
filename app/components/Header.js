import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, Modal, ScrollView, Alert } from "react-native";
import * as ImagePicker from 'expo-image-picker';
import { useSelector, useDispatch } from 'react-redux';
import { setProfileImage } from '../store/authSlice';
import { setProfileImage as setStorageProfileImage, getProfileImage } from '../utils/storage';
import CalendarScreen from "./CalendarNotification";
import PaymentsScreen from "./PaymentNotification";
import CommunityScreen from "./CommunityNotification";
import DevelopmentScreen from "./DevelopmentNotification";
import { Ionicons } from "@expo/vector-icons";

const Header = ({ userName }) => {
  const [activeModal, setActiveModal] = useState(null);
  const dispatch = useDispatch();
  const profileImage = useSelector(state => state.auth.profileImage);

  useEffect(() => {
    // Load profile image from storage on component mount
    const loadProfileImage = async () => {
      try {
        const storedImage = await getProfileImage();
        if (storedImage) {
          dispatch(setProfileImage(storedImage));
        }
      } catch (error) {
        console.error('Error loading profile image:', error);
      }
    };
    
    loadProfileImage();
  }, []);

  const closeModal = () => setActiveModal(null);

  const pickImage = async () => {
    // Request permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    // Launch image picker
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      // Save image to Redux and storage
      dispatch(setProfileImage(result.assets[0].uri));
      await setStorageProfileImage(result.assets[0].uri);
    }
  };

  return (
    <View className="w-full h-28 px-4 flex-row items-center justify-between bg-[#292C32] shadow-sm border-b-2 border-[#F3BE4B]">
      
      {/* LEFT SIDE - User Info */}
      <View className="flex-row items-center flex-1">
        <TouchableOpacity onPress={pickImage}>
          {profileImage ? (
            <Image
              source={{ uri: profileImage }}
              className="w-10 h-10 rounded-full mr-3"
            />
          ) : (
            <View className="w-10 h-10 rounded-full mr-3 bg-gray-500 items-center justify-center">
              <Ionicons name="person" size={24} color="white" />
            </View>
          )}
        </TouchableOpacity>
        <View>
          <Text className="text-[14px] font-semibold text-white">
            {userName || "User"}
          </Text>
          <Text className="text-white font-Inmedium text-[12px]">Lets make a plan</Text>
        </View>
      </View>

      {/* RIGHT SIDE - Notification + Icons */}
      <View className="items-start flex-col flex-1">
        <Text className="text-white mb-1 font-Interbold text-[10px]">Notifications</Text>
        <View className="flex-row space-x-3">
          {/* ICON 1 */}
          <TouchableOpacity onPress={() => setActiveModal("calendar")}>
            <View className="relative">
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402807/eb0e65295d5914bc18debfdc1262f0cd88674b16_jdijle.png",
                }}
                resizeMode="contain"
                resizeMethod="contain"
                style={{ width: 38, height: 37 }}
              />
              <Text className="text-white text-[6px] text-center">Calendar</Text>
              <View className="absolute -top-1 -right-1 bg-red-600 border-white border-2 rounded-full w-5 h-5 items-center justify-center">
                <Text className="text-white text-xs font-bold">1</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* ICON 2 */}
          <TouchableOpacity onPress={() => setActiveModal("payments")}>
            <View className="relative">
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402807/71bd551e7f95d13dfcac535769918f02726c4301_kk9rm4.png",
                }}
                resizeMode="contain"
                resizeMethod="contain"
                style={{ width: 28, height: 37 }}
              />
              <Text className="text-white text-[6px] text-center">Payments</Text>
              <View className="absolute -top-1 -right-1 bg-red-600  border-white border-2 rounded-full w-5 h-5 items-center justify-center">
                <Text className="text-white text-xs font-bold">2</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* ICON 3 */}
          <TouchableOpacity onPress={() => setActiveModal("community")}>
            <View className="relative">
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402807/fd3bc2e831ddda42501e119c5d19a6f5f946601c_qmr4lc.png",
                }}
                resizeMode="contain"
                resizeMethod="contain"
                style={{ width: 28, height: 37 }}
              />
              <Text className="text-white text-[6px] text-center">Community</Text>
              <View className="absolute -top-1 -right-1 bg-red-600  border-white border-2 rounded-full w-5 h-5 items-center justify-center">
                <Text className="text-white text-xs font-bold">1</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* ICON 4 */}
          <TouchableOpacity onPress={() => setActiveModal("development")}>
            <View className="relative">
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402807/41d66ee2e5d7a0db0da98bbdfae75b58f05ce1f7_yutafe.png",
                }}
                style={{ width: 28, height: 37 }}
                resizeMode="contain"
                resizeMethod="contain"
              />
              <Text className="text-white text-[6px] text-center">Development</Text>
              <View className="absolute -top-1 -right-1 bg-red-600  border-white border-2 rounded-full w-5 h-5 items-center justify-center">
                <Text className="text-white text-xs font-bold">3</Text>
              </View>
            </View>
          </TouchableOpacity>
          
          <Modal visible={!!activeModal} animationType="slide">
            <ScrollView className="flex-1 bg-white">
              {/* Header Bar */}
              <View className="flex-row items-center p-4 border-b border-gray-200">
                {/* Back Arrow */}
                <TouchableOpacity onPress={closeModal} className="mr-3">
                  <Ionicons name="chevron-back" size={24} color="#1f2937" />
                </TouchableOpacity>

                {/* Active Screen Title */}
                <Text className="text-lg font-semibold text-gray-800">
                  {activeModal === "calendar" && "Calendar / Planner"}
                  {activeModal === "payments" && "Payments"}
                  {activeModal === "community" && "Community"}
                  {activeModal === "development" && "Development"}
                </Text>
              </View>

              {/* Active Screen Content */}
              <View className="flex-1 p-4">
                {activeModal === "calendar" && <CalendarScreen />}
                {activeModal === "payments" && <PaymentsScreen />}
                {activeModal === "community" && <CommunityScreen />}
                {activeModal === "development" && <DevelopmentScreen />}
              </View>
            </ScrollView>
          </Modal>
        </View>
      </View>
    </View>
  );
};

export default Header;
import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

const Header = ({ userName }) => {
  return (
    <View className="w-full h-28 px-4 flex-row items-center justify-between bg-[#292C32] shadow-sm border-b-2 border-[#F3BE4B]">
      
      {/* LEFT SIDE - User Info */}
      <View className="flex-row items-center flex-1">
        <Image
          source={{
            uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402808/9ed9f07fa86f1e22f8eb4363c1e49f7e7b52573b_xbza4q.png",
          }}
          className="w-10 h-10 rounded-full mr-3"
        />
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
          <TouchableOpacity>
            <View className="relative">
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402807/eb0e65295d5914bc18debfdc1262f0cd88674b16_jdijle.png",
                }}
                style={{ width: 38, height: 37 }}
              />
                                   <Text className="text-white text-[6px] text-center">Calendar</Text>
              <View className="absolute -top-1 -right-1 bg-red-600 border-white border-2 rounded-full w-5 h-5 items-center justify-center">
                <Text className="text-white text-xs font-bold">1</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* ICON 2 */}
          <TouchableOpacity>
            <View className="relative">
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402807/71bd551e7f95d13dfcac535769918f02726c4301_kk9rm4.png",
                }}
                style={{ width: 28, height: 37 }}
              />
                     <Text className="text-white text-[6px] text-center">Payments</Text>
              <View className="absolute -top-1 -right-1 bg-red-600  border-white border-2 rounded-full w-5 h-5 items-center justify-center">
                <Text className="text-white text-xs font-bold">2</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* ICON 3 */}
          <TouchableOpacity>
            <View className="relative">
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402807/fd3bc2e831ddda42501e119c5d19a6f5f946601c_qmr4lc.png",
                }}
                style={{ width: 28, height: 37 }}
              />
                            <Text className="text-white text-[6px] text-center">Community</Text>
              <View className="absolute -top-1 -right-1 bg-red-600  border-white border-2 rounded-full w-5 h-5 items-center justify-center">
                <Text className="text-white text-xs font-bold">1</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* ICON 4 */}
          <TouchableOpacity>
            <View className="relative">
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402807/41d66ee2e5d7a0db0da98bbdfae75b58f05ce1f7_yutafe.png",
                }}
                style={{ width: 28, height: 37 }}
              />
              <Text className="text-white text-[6px] text-center">Development</Text>
              <View className="absolute -top-1 -right-1 bg-red-600  border-white border-2 rounded-full w-5 h-5 items-center justify-center">
                <Text className="text-white text-xs font-bold">3</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Header;

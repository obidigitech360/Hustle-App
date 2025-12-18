import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

const TabSelector = ({
  tabs,
  onTabChange,
  initialTab,
  disableTabs = false,
  centerText = false // New prop to control text alignment
}) => {
  const [selectedTab, setSelectedTab] = useState(initialTab || tabs[0]);

  const handleTabPress = (tab) => {
    if (disableTabs) return; // Ignore clicks when tabs are disabled
    setSelectedTab(tab);
    onTabChange(tab);
  };

  return (
    <View className="flex-row mb-4">
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          className="flex-1 items-start p-1"
          onPress={() => handleTabPress(tab)}
        >
          <Text
            numberOfLines={1}
            className={`font-Interbold text-[14px] ${selectedTab === tab ? "text-black" : "text-black"
              } ${centerText ? "text-center w-full" : ""}`}
          >
            {tab.toUpperCase()}
          </Text>
          <View
            className={`w-full h-[3px] rounded-full mt-1 ${selectedTab === tab ? "bg-[#000000]" : "bg-[#D9D9D9]"
              }`}
          ></View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TabSelector;
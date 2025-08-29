import React from "react";
import { View, Image, Text, Dimensions, TouchableOpacity } from "react-native";

const { width: screenWidth } = Dimensions.get("window");

const Twoimgslider = ({ images, onCardPress }) => {
  if (!images || images.length === 0) {
    return null;
  }

  const outerPadding = 8; // small spacing from screen edges
  const gap = 10;          // bigger space between the two cards
  const cardWidth = (screenWidth - outerPadding * 2 - gap) / 2;

  return (
    <View
      style={{
        flexDirection: "row",
        paddingHorizontal: outerPadding,
        marginTop: -10,          // no top margin
        paddingTop: 0,         // no top padding
      }}
    >
      {images.slice(0, 2).map((item, index) => (
        <TouchableOpacity
          key={item.id}
          onPress={() => onCardPress?.(item)}
          activeOpacity={0.8}
          style={{
            width: cardWidth,
            marginRight: index === 0 ? gap : 0, // only left card gets the gap
          }}
        >
          <Image
            source={item.imageDataUrl}
            style={{
              width: "100%",
              height: 100,
              resizeMode: "cover",
              borderRadius: 5,
            }}
          />
          <Text className="font-Interbold text-[10px]">{item.name}</Text>
          <Text className="font-Inmedium text-[8px] text-[#979797]">
            {item.description}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default Twoimgslider;

import React, { useRef, useState } from "react";
import { View, Image, Dimensions, FlatList, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Get screen width to set full-width images
const { width: screenWidth } = Dimensions.get("window");

const SmallCards = ({ images }) => {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const isNavigatingRef = useRef(false);

  // Check if images prop is passed
  if (!images || images.length === 0) {
    return null; // Or render a loading spinner or a fallback component
  }

  // Calculate how many items are visible at once
  const itemWidth = screenWidth * 0.40;
  const itemsPerView = Math.floor(screenWidth / itemWidth);
  const maxIndex = Math.max(0, images.length - itemsPerView);

  // Navigate to specific index with smooth animation
  const goToIndex = (index) => {
    if (isNavigatingRef.current || !flatListRef.current) return;

    const clampedIndex = Math.max(0, Math.min(index, maxIndex));
    isNavigatingRef.current = true;

    flatListRef.current.scrollToIndex({
      index: clampedIndex,
      animated: true,
      viewPosition: 0,
    });

    setCurrentIndex(clampedIndex);

    // Release navigation lock after animation completes
    setTimeout(() => {
      isNavigatingRef.current = false;
    }, 600);
  };

  // Go to next slide
  const goToNext = () => {
    const nextIndex = Math.min(currentIndex + 1, maxIndex);
    goToIndex(nextIndex);
  };

  // Go to previous slide
  const goToPrevious = () => {
    const prevIndex = Math.max(currentIndex - 1, 0);
    goToIndex(prevIndex);
  };

  // Handle scroll to update current index
  const handleScroll = (event) => {
    if (isNavigatingRef.current) return;

    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(contentOffsetX / itemWidth);
    const clampedIndex = Math.max(0, Math.min(newIndex, maxIndex));

    if (clampedIndex !== currentIndex) {
      setCurrentIndex(clampedIndex);
    }
  };

// Custom render item for the FlatList
const renderItem = ({ item }) => {
  return (
    <View
      style={{
        width: itemWidth,
        height: 140, // Slightly taller for company + rating
        justifyContent: "flex-start",
        alignItems: "flex-start",
        marginHorizontal: 2,
      }}
    >
      {/* Product Image */}
      <Image
        source={item.imageDataUrl}
        style={{
          width: "100%",
          height: "70%",
          resizeMode: "cover",
          borderRadius: 4,
        }}
      />

      {/* Item Name */}
      <Text className="text-[10px] font-Interbold" style={{ marginTop: 2 }}>
        {item.name}
      </Text>

      {/* Company + Rating Row */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          marginTop: 2,
        }}
      >
        {/* Company Name */}
        <Text className="text-[9px] text-gray-500 font-Inmedium">
          {item.company}
        </Text>

        {/* Rating with Star */}
        {item.rating ? (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="star" size={10} color="#102640" />
            <Text className="text-[9px] text-gray-700 font-Inmedium ml-1">
              {item.rating} ({item.reviews})
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};

  

  return (
    <View
      style={{
        flex: 1,
        width: "100%", // Ensure the container takes full width
        overflow: "hidden", // Prevent overflow
        position: 'relative', // For positioning arrows
      }}
    >
      <FlatList
        ref={flatListRef}
        data={images}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemWidth} // Snap to 40% of the screen width
        decelerationRate="fast"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingLeft: 0, // No padding needed for the first image
        }}
        onScrollToIndexFailed={(info) => {
          // Handle scroll to index failure gracefully
          const wait = new Promise(resolve => setTimeout(resolve, 500));
          wait.then(() => {
            flatListRef.current?.scrollToIndex({
              index: info.index,
              animated: true,
              viewPosition: 0
            });
          });
        }}
      />

      {/* Navigation Arrows - Always visible */}
      <View style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 20, // Avoid overlapping with text
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 5,
        pointerEvents: 'box-none',
        zIndex: 1000,
      }}>
        {/* Previous Arrow */}
        <TouchableOpacity
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            width: 25,
            height: 50,
            borderRadius: 25,

          }}
          onPress={goToPrevious}
          activeOpacity={0.7}
          disabled={isNavigatingRef.current}
        >
          <Image
            source={{
              uri: "https://res.cloudinary.com/dzngpgki4/image/upload/v1743894055/Arrow_drop_left_ywufj5.png"
            }}
            style={{
              width: 24,
              height: 24,
              tintColor: 'rgba(255,255,255,0.95)'
            }}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Next Arrow */}
        <TouchableOpacity
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            width: 25,
            height: 50,
            borderRadius: 25,

          }}
          onPress={goToNext}
          activeOpacity={0.7}
          disabled={isNavigatingRef.current}
        >
          <Image
            source={{
              uri: "https://res.cloudinary.com/dzngpgki4/image/upload/v1743894091/Arrow_drop_left_1_othpaw.png"
            }}
            style={{
              width: 24,
              height: 24,
              tintColor: 'rgba(255,255,255,0.95)'
            }}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SmallCards;
import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Image,
  Text,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";

const { width: screenWidth } = Dimensions.get("window");

const AdBanner = ({ slides }) => {
  const scrollViewRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplayActive, setIsAutoplayActive] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState({});
  const autoplayIntervalRef = useRef(null);
  const isNavigatingRef = useRef(false);

  // Constants
  const horizontalSpacing = 4;
  const sliderWidth = screenWidth - horizontalSpacing * 2;
  const sliderHeight = screenWidth * 0.5625; // 16:9 aspect ratio

  // Filter and validate slides
  const uniqueSlides = React.useMemo(() => {
    if (!Array.isArray(slides)) return [];

    return slides.filter((slide) => {
      if (!slide) return false;

      // Check if image exists and is valid
      return (
        slide.backgroundImage &&
        (typeof slide.backgroundImage === "string" ||
          slide.backgroundImage.uri ||
          (typeof slide.backgroundImage === "number" &&
            slide.backgroundImage > 0))
      );
    });
  }, [slides]);

  const getImageSource = (image) => {
    if (!image) return null;

    if (typeof image === "string") {
      return { uri: image };
    } else if (typeof image === "number") {
      return image;
    } else if (image.uri) {
      return { uri: image.uri };
    }
    return null;
  };

  // AutoPlay Logic
  const startAutoplay = () => {
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    if (uniqueSlides.length <= 1) return;

    autoplayIntervalRef.current = setInterval(() => {
      if (isAutoplayActive && !isNavigatingRef.current) {
        goToNext();
      }
    }, 5000);
  };

  const stopAutoplay = () => {
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current);
      autoplayIntervalRef.current = null;
    }
  };

  const pauseAutoplay = () => {
    setIsAutoplayActive(false);
    stopAutoplay();
    setTimeout(() => {
      setIsAutoplayActive(true);
      startAutoplay();
    }, 5000);
  };

  // Navigation Logic
  const goToIndex = (index) => {
    if (
      isNavigatingRef.current ||
      !scrollViewRef.current ||
      uniqueSlides.length === 0
    )
      return;

    isNavigatingRef.current = true;
    const safeIndex = Math.max(0, Math.min(index, uniqueSlides.length - 1));
    const xOffset = safeIndex * sliderWidth;

    scrollViewRef.current.scrollTo({ x: xOffset, y: 0, animated: true });
    setCurrentIndex(safeIndex);

    setTimeout(() => {
      isNavigatingRef.current = false;
    }, 600);
  };

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % uniqueSlides.length;
    goToIndex(nextIndex);
  };

  const goToPrevious = () => {
    const prevIndex =
      currentIndex === 0 ? uniqueSlides.length - 1 : currentIndex - 1;
    goToIndex(prevIndex);
  };

  const handleScroll = (event) => {
    if (isNavigatingRef.current) return;

    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(contentOffsetX / sliderWidth);
    if (
      newIndex !== currentIndex &&
      newIndex >= 0 &&
      newIndex < uniqueSlides.length
    ) {
      setCurrentIndex(newIndex);
    }
  };

  // Lifecycle
  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [uniqueSlides.length]);

  useEffect(() => {
    if (isAutoplayActive && uniqueSlides.length > 1) {
      startAutoplay();
    } else {
      stopAutoplay();
    }
  }, [isAutoplayActive, uniqueSlides.length]);

  // Handle image loading errors
  const handleImageError = (index) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }));
    console.warn(`Failed to load image for slide ${index}`);
  };

  const handleImageLoad = (index) => {
    setImageErrors((prev) => ({ ...prev, [index]: false }));
    setIsLoading(false);
  };

  if (!uniqueSlides.length) {
    return null;
  }

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
        marginVertical: 10,
      }}
    >
      <View
        style={{
          width: sliderWidth,
          height: sliderHeight,
          marginHorizontal: horizontalSpacing,
          borderRadius: 5,
          overflow: "hidden",
          elevation: 3,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          backgroundColor: "#f0f0f0",
        }}
      >
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          onScrollBeginDrag={pauseAutoplay}
          scrollEventThrottle={16}
          decelerationRate="fast"
          snapToInterval={sliderWidth}
          contentContainerStyle={{ width: sliderWidth * uniqueSlides.length }}
        >
          {uniqueSlides.map((item, index) => (
            <View
              key={`slide-${index}`}
              style={{ width: sliderWidth, height: sliderHeight }}
            >
              <TouchableOpacity
                style={{ flex: 1 }}
                onPress={() => {
                  pauseAutoplay();
                  // example navigation
                  // router.push("/addetails");
                }}
                activeOpacity={0.9}
              >
                <Image
                  source={getImageSource(item.backgroundImage)}
                  style={{
                    width: sliderWidth,
                    height: sliderHeight,
                    resizeMode: "cover",
                  }}
                  onError={() => handleImageError(index)}
                  onLoad={() => handleImageLoad(index)}
                />

                {/* Logo Overlay */}
                {item.topLeftLogo && (
                  <View
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      borderRadius: 8,
                      padding: 4,
                    }}
                  >
                    <Image
                      source={{ uri: item.topLeftLogo }}
                      style={{
                        width: 80,
                        height: 40,
                        resizeMode: "contain",
                      }}
                    />
                  </View>
                )}

                {/* Play Button in Center */}
                <View
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: [{ translateX: -30 }, { translateY: -30 }],
                    zIndex: 10,
                  }}
                >
                  <Image
                    source={{
                      uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756415525/fc941b40afdb2548dfada7f365909a5de34b76ac_jpplov.png",
                    }}
                    style={{
                      width: 50,
                      height: 50,
                      resizeMode: "contain",
                    }}
                  />
                </View>

                {/* Bottom White Overlay with Heading & Description */}
                {(item.heading || item.description) && (
                  <View
                    style={{
                      position: "absolute",
                      bottom: 10,
                      left: 0,
                      right: 0,
                      backgroundColor: "rgba(255,255,255,0.45)",
                      padding: 10,
                    }}
                  >
                    {item.heading && (
                      <Text
                      className="font-Interbold text-[10px] text-white"
                      >
                        {item.heading}
                      </Text>
                    )}

                    {item.description && (
                      <Text         className="font-Interbold text-[10px] text-white">
                        {item.description}
                      </Text>
                    )}
                  </View>
                )}
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* Navigation Dots */}
        <View
          style={{
            position: "absolute",
            bottom: 10,
            width: "100%",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {uniqueSlides.map((_, index) => (
            <TouchableOpacity
              key={`dot-${index}`}
              onPress={() => {
                pauseAutoplay();
                goToIndex(index);
              }}
              style={{
                width: currentIndex === index ? 20 : 6,
                height: 6,
                borderRadius: 3,
                backgroundColor:
                  currentIndex === index
                    ? "#fff"
                    : "rgba(255,255,255,0.5)",
                marginHorizontal: 3,
              }}
            />
          ))}
        </View>

        {/* Navigation Arrows */}
        {uniqueSlides.length > 1 && (
          <View
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: 10,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                pauseAutoplay();
                goToPrevious();
              }}
              style={{
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 20,
              }}
            >
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dzngpgki4/image/upload/v1743894055/Arrow_drop_left_ywufj5.png",
                }}
                style={{ width: 24, height: 24, tintColor: "#fff" }}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                pauseAutoplay();
                goToNext();
              }}
              style={{
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 20,
              }}
            >
              <Image
                source={{
                  uri: "https://res.cloudinary.com/dzngpgki4/image/upload/v1743894091/Arrow_drop_left_1_othpaw.png",
                }}
                style={{ width: 24, height: 24, tintColor: "#fff" }}
              />
            </TouchableOpacity>
          </View>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <View
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(255,255,255,0.8)",
            }}
          >
            <ActivityIndicator size="large" color="#155528" />
          </View>
        )}
      </View>
    </View>
  );
};

export default AdBanner;

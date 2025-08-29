import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter, usePathname } from "expo-router"; // Navigation and current route

const Footer = () => {
  const router = useRouter();
  const pathname = usePathname(); // Get current route

  // Define tabs with image paths, active states, and routes
  const tabs = [
    {
      label: "Home",
      activeImage: require("../../assets/images/HomeImages/Icons/footer icon/home.png"),
      inactiveImage: require("../../assets/images/HomeImages/Icons/footer icon/home.png"),
      path: "/home",
    },
    {
      label: "Chat",
      activeImage: require("../../assets/images/HomeImages/Icons/footer icon/image.png"),
      inactiveImage: require("../../assets/images/HomeImages/Icons/footer icon/image.png"),
      path: "/chat",
    },
    {
      label: "Record",
      activeImage: require("../../assets/images/HomeImages/Icons/footer icon/record.png"),
      inactiveImage: require("../../assets/images/HomeImages/Icons/footer icon/record.png"),
      path: "/records",
    },
    {
      label: "Enterprise",
      activeImage: require("../../assets/images/HomeImages/Icons/footer icon/enterprise.png"),
      inactiveImage: require("../../assets/images/HomeImages/Icons/footer icon/enterprise.png"),
      path: "/enterprise",
    },
    {
      label: "Settings",
      activeImage: require("../../assets/images/HomeImages/Icons/footer icon/settings.png"),
      inactiveImage: require("../../assets/images/HomeImages/Icons/footer icon/settings.png"),
      path: "/settings",
    },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab, index) => {
        const isActive = pathname === tab.path;

        return (
          <TouchableOpacity
            key={index}
            style={[styles.button, isActive && styles.activeButton]}
            onPress={() => router.push(tab.path)}
          >
            <View
              style={[
                styles.iconContainer,
                tab.label === "Record" && styles.recordIconContainer, // Special style for "Record"
              ]}
            >
              <Image
                source={isActive ? tab.activeImage : tab.inactiveImage}
                style={[
                  styles.iconImage,
                  tab.label === "Record" && styles.recordIconImage, // Special image style for "Record"
                ]}
                resizeMode="contain"
              />
            </View>
            <Text style={[styles.text, isActive && styles.activeText]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff", // White background
    paddingVertical: 23,
    paddingHorizontal: 0,
  },
  button: {
    alignItems: "center",
  },
  activeButton: {},
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  recordIconContainer: {
    backgroundColor: "#dcdcdc", // Gray background for "Record"
    marginTop: -5, // Adjust margin for "Record" icon container
  },
  iconImage: {
    width: 19,
    height: 19, // Default size
    resizeMode: "cover",
  },
  recordIconImage: {
    width: 25, // Increased width for "Record"
    height: 25, // Adjust height proportionally if needed
  },
  text: {
    color: "#6b6b6b", // Inactive text color
    fontSize: 10,
    fontFamily: "Inter",
    marginTop: 5, // Keep text in default position
  },
  activeText: {
    color: "#000", // Active text color
    fontFamily: "Inter",
  },
});

export default Footer;

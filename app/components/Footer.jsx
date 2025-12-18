import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

const Footer = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Define tabs with image paths, active states, and routes
  const tabs = [
    {
      label: "Home",
      activeImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756477394/aba35a5de70569691f4b84cd562af8b7062da19a_s7p4hn.png" },
      inactiveImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756477394/aba35a5de70569691f4b84cd562af8b7062da19a_s7p4hn.png" },
      routeName: "Home",
    },
    {
      label: "Chat",
      activeImage: {uri:"https://res.cloudinary.com/dizs0asmy/image/upload/v1756477423/c709b95393183524d1c9ae753dc1d55dc740757b_xxcjpw.png"},
      inactiveImage: {uri:"https://res.cloudinary.com/dizs0asmy/image/upload/v1756477423/c709b95393183524d1c9ae753dc1d55dc740757b_xxcjpw.png"},
      routeName: "Chat",
    },
    {
      label: "Record",
      activeImage: {uri:"https://res.cloudinary.com/dizs0asmy/image/upload/v1756477435/02e02bc8e54a5252b1bc54a5fdc81146b8b7a999_sl03yz.png"},
      inactiveImage: {uri:"https://res.cloudinary.com/dizs0asmy/image/upload/v1756477435/02e02bc8e54a5252b1bc54a5fdc81146b8b7a999_sl03yz.png"},
      routeName: "Record",
    },
    {
      label: "Enterprise",
      activeImage: {uri:"https://res.cloudinary.com/dizs0asmy/image/upload/v1756477456/1703969606f958426886a4b7f9c234e3df03b497_tceaub.png"},
      inactiveImage: {uri:"https://res.cloudinary.com/dizs0asmy/image/upload/v1756477456/1703969606f958426886a4b7f9c234e3df03b497_tceaub.png"},
      routeName: "Enterprise",
    },
    {
      label: "Settings",
      activeImage: {uri:"https://res.cloudinary.com/dizs0asmy/image/upload/v1756477411/fd940c48c9f083e4053782cfea1f731a40c88373_tzovkt.png"},
      inactiveImage: {uri:"https://res.cloudinary.com/dizs0asmy/image/upload/v1756477411/fd940c48c9f083e4053782cfea1f731a40c88373_tzovkt.png"},
      routeName: "Settings",
    },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab, index) => {
        const isActive = route.name === tab.routeName;

        return (
          <TouchableOpacity
            key={index}
            style={[styles.button, isActive && styles.activeButton]}
            onPress={() => navigation.navigate(tab.routeName)}
          >
            <View
              style={[
                styles.iconContainer,
                tab.label === "Record" && styles.recordIconContainer,
              ]}
            >
              <Image
                source={isActive ? tab.activeImage : tab.inactiveImage}
                style={[
                  styles.iconImage,
                  tab.label === "Record" && styles.recordIconImage,
                ]}
                resizeMode="contain"
              />
            </View>
            <Text style={[styles.text, isActive && styles.activeText]}>
              {tab.label}
            </Text>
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
    backgroundColor: "#fff",
    paddingVertical: 23,
    paddingHorizontal: 0,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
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
    backgroundColor: "#dcdcdc",
    marginTop: -5,
  },
  iconImage: {
    width: 19,
    height: 19,
    resizeMode: "cover",
  },
  recordIconImage: {
    width: 25,
    height: 25,
  },
  text: {
    color: "#6b6b6b",
    fontSize: 10,
    fontFamily: "Inter",
    marginTop: 5,
  },
  activeText: {
    color: "#000",
    fontFamily: "Inter",
  },
});

export default Footer;
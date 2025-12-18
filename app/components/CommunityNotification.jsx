import { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function CommunityScreen() {
  const [openUpcoming, setOpenUpcoming] = useState(true);
  const [openFinished, setOpenFinished] = useState(true);
  const [liked, setLiked] = useState({}); // store liked state per card

  const upcoming = [
    {
      id: "#POST201",
      title: "Bonus",
      visit: "AGM. Bonus announcement for all community members. Dividend payment 2025.8.20",
      location: "Love This",
      time: "Aug 25, 6:00 PM",
      image: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756509793/1ae1ddb74094add26048cf1c143456723ea7d347_1_xvfecd.png",
    },
    {
      id: "#POST202",
      title: "Training",
      visit: "Business Management training for Small and medium size enterprises.",
      location: "Love This",
      time: "Aug 28, 9:00 AM",
      image: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756510407/e599a6891529905ba5ed0bb31b52572170d7d040_1_curltz.png",
    },
  ];

  const finished = [
    {
      id: "#POST301",
      title: "Business Mentorship",
      visit: "Business mentorship for enabling SMMEs to grow int sustainable ventures",
      location: "Love This",
      time: "Jul 15, 2025",
      image: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756509807/1b9754e947bb4d227e7234d7f7392f5097629f50_1_nr6pwm.png",
    },
    {
      id: "#POST302",
      title: "Funding",
      visit: "Funding for community value addition project to build local offtake capability",
      location: "Love This",
      time: "Jul 10, 2025",
      image: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756510407/361f1faa0bab36279f3ee9add044d860135e541c_3_rbkr6i.png",
    },
    {
      id: "#POST303",
      title: "Internship",
      visit: "Get experience in working with oftake partner. this simulates real life experince",
      location: "Love This",
      time: "Jul 05, 2025",
      image: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756510407/884fc034922ffd36f41131f6bbce442d58708ad6_2_odnfqs.png",
    },
  ];

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const Section = ({ title, count, open, toggle, items }) => (
    <View className="mb-6">
      {/* Section Header */}
      <View className="flex-row items-center mb-3">
        <Text className="font-Interbold text-[14px] font-semibold">
          {title} ({count})
        </Text>
        <View className="flex-1 h-[1px] bg-gray-300 mx-2" />
        <TouchableOpacity
          onPress={toggle}
          className="bg-[#F5F5F5] p-3 rounded-full"
        >
          {open ? (
            <Ionicons name="chevron-down" size={18} color="gray" />
          ) : (
            <Ionicons name="chevron-up" size={18} color="gray" />
          )}
        </TouchableOpacity>
      </View>

      {/* Cards */}
      {open && (
        <View>
          {items.map((item, i) => (
            <View
              key={i}
              className="flex-row bg-[#F5F5F5] items-center rounded-lg shadow-sm p-3 mb-4"
            >
              {/* Left Image */}
              <Image
                source={{ uri: item.image }}
                className="w-20 h-20 rounded-lg mr-3"
              />

              {/* Right Content */}
              <View className="flex-1">
                {/* Header Row */}
       

                <Text className="font-Interbold text-[14px] mt-1">
                  {item.title}
                </Text>
                <Text className="font-Inmedium text-[10px] mt-1">
                  {item.visit}
                </Text>

                {/* Location */}
                <View className="flex-row justify-between items-center mt-2">
                <Image
          source={{
            uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756402808/9ed9f07fa86f1e22f8eb4363c1e49f7e7b52573b_xbza4q.png",
          }}
          className="w-7 h-7 rounded-full mr-3"
        />
        
                  <Text className="ml-1 font-Inmedium text-[12px] text-black">
                    {item.location}
                  </Text>
                  <TouchableOpacity onPress={() => toggleLike(item.id)}>
                    {liked[item.id] ? (
                      <Ionicons name="heart" size={25} color="red" />
                    ) : (
                      <Ionicons name="heart-outline" size={25} color="gray" />
                    )}
                  </TouchableOpacity>
                </View>

          
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <ScrollView className="p-2 bg-gray-50 flex-1">
      <Text className="font-Interbold text-[14px] mb-2">COMMUNITY</Text>
      <Text className="font-Interbold text-[14px] mt-4">NOTICE BOARD</Text>
      <Section
        title="Upcoming"
        count={upcoming.length}
        open={openUpcoming}
        toggle={() => setOpenUpcoming(!openUpcoming)}
        items={upcoming}
      />

      <Section
        title="Finished"
        count={finished.length}
        open={openFinished}
        toggle={() => setOpenFinished(!openFinished)}
        items={finished}
      />
    </ScrollView>
  );
}

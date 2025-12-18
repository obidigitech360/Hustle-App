import { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function CalendarPlanner() {
  const [openUpcoming, setOpenUpcoming] = useState(true);
  const [openFinished, setOpenFinished] = useState(true);

  const upcoming = [
    {
      id: "#RSV10210",
      date: "AUG 15",
      time: "10:00–11:00 AM",
      title: "Deep Cleaning",
      visit: "Visit #2 - Deep cleaning at the end of lease",
      location: "Boss Lady House",
      payment: { amount: "R 150", received: false },
    },
  ];

  const finished = [
    {
      id: "#RSV10211",
      date: "JUL 15",
      time: "10:00–11:00 AM",
      title: "Deep Cleaning",
      visit: "Visit #2 - Deep cleaning at the end of lease",
      location: "2 Rd, Housing Estate, City",
      payment: { amount: "R 200", received: true },
    },
    {
      id: "#RSV10212",
      date: "JUL 10",
      time: "10:00–11:00 AM",
      title: "Deep Cleaning",
      visit: "Visit #2 - Deep cleaning at the end of lease",
      location: "2 Rd, Housing Estate, City",
      payment: { amount: "R 180", received: true },
    },
    {
      id: "#RSV10213",
      date: "JUL 05",
      time: "10:00–11:00 AM",
      title: "Deep Cleaning",
      visit: "Visit #2 - Deep cleaning at the end of lease",
      location: "2 Rd, Housing Estate, City",
      payment: { amount: "R 120", received: false },
    },
  ];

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

      {/* Timeline Items */}
      {open && (
        <View>
          {items.map((item, i) => {
            const [month, day] = item.date.split(" ");
            return (
              <View key={i} className="flex-row">
                {/* Timeline Column */}
                <View className="w-12 items-center relative">
                  <View className="absolute top-14 bottom-0 w-1 bg-[#292C32]" />
                  <Text className="text-xs font-semibold text-gray-700 mb-1 bg-gray-50 px-1 z-10">
                    {month}
                  </Text>
                  <View className="w-10 h-10 rounded-full bg-[#292C32] items-center justify-center z-10">
                    <Text className="text-sm text-white font-bold">{day}</Text>
                  </View>
                </View>

                {/* Connector + Card */}
                <View className="flex-1 mb-6 relative">
                  <View className="absolute left-0 top-6 h-[1px] w-6 bg-blue-300" />
                  <View className="ml-6 rounded-lg shadow-sm p-3 bg-[#F5F5F5]">
                    {/* Top Info */}
                    <View className="flex-row justify-between mb-1">
                      <Text className="font-Interbold text-[12px]">
                        {item.time}
                      </Text>
                      <Text className="font-Interbold text-[12px] text-[#979797]">
                        {item.id}
                      </Text>
                    </View>

                    <Text className="font-Interbold text-[14px]">
                      {item.title}
                    </Text>
                    <Text className="font-Inmedium text-[12px] mt-2">
                      {item.visit}
                    </Text>

                    {/* Location + Details */}
                    <View className="flex-row justify-between items-center mt-2">
                      <View className="flex-row items-center">
                        <MaterialIcons
                          name="location-on"
                          size={20}
                          color="#292C32"
                        />
                        <Text className="ml-1 font-Interbold text-[12px] text-black">
                          {item.location}
                        </Text>
                      </View>
                      <TouchableOpacity className="bg-[#292C32] rounded-md px-3 py-1">
                        <Text className="font-Inmedium text-[10px] text-white">
                          Details
                        </Text>
                      </TouchableOpacity>
                    </View>

                    {/* Payment Section */}
                    {item.payment && (
                      <View className="mt-3 bg-[#D9D9D9] rounded-lg p-2">
                        {/* Heading */}
                        <Text className="font-Interbold text-[12px]  text-black">
                          Total Payment
                        </Text>
                        {/* Amount + Button */}
                        <View className="flex-row justify-between items-center mt-2">
                          <Text className="font-Interbold text-[16px] text-black">
                            {item.payment.amount}
                          </Text>
                          <TouchableOpacity
                            className={`px-4 py-1 rounded-md ${
                              item.payment.received
                                ? "bg-[#F3BE4B]"
                                : "bg-[#292C32]"
                            }`}
                          >
                            <Text className="text-white text-[12px] font-Interbold">
                              {item.payment.received ? "Received" : "Pay"}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );

  return (
    <ScrollView className="p-1 bg-gray-50 flex-1">
      <Text className="font-Interbold text-[14px] mb-2">SCHEDULE</Text>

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

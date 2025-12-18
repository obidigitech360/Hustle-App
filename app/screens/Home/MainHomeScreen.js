import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import { clearAuth, getUserData } from '../../utils/storage';
import Header from '../../components/Header';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import InfoCards from '../../components/InfoCards';
import AdBanner from '../../components/AdBanner';
import FeatureCards from '../../components/FeatureCards';
import TabSelector from '../../components/TabSelector';

const HomeScreen = ({ navigation }) => {
  const [userName, setUserName] = useState('');
  const dispatch = useDispatch();
  
  const authState = useSelector(state => state.auth) || {
    isGuest: false,
    loggedIn: false
  };
  
  const [jobsHustleTab, setJobsHustleTab] = useState("JOBS");
  const [marketContractsTab, setMarketContractsTab] = useState("MARKET");
  const [dealsInvestmentTab, setDealsInvestmentTab] = useState("DEALS");
  const [communityEsgTab, setCommunityEsgTab] = useState("COMMUNITY");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await getUserData();
        if (userData && userData.name) {
          setUserName(userData.name);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    if (!authState.isGuest) {
      fetchUserData();
    }
  }, [authState.isGuest]);

  const smallimages2 = [
    {
      id: "1",
      description: "Get certified and increase job opportunities",
      name: "Skilled workers",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418287/7fed533945185412cb23753bb228953ed289409e_bgajnc.png" },
    },
    {
      id: "2",
      description: "Opportunities for freelance",
      name: "Entrepreneurs ",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418290/f336512999fd7dd6d4a1e9a43dc73d03c8a08da7_mu7emj.png" },
    },
  ];

  const smallimages = [
    {
      id: "1",
      name: "Handyman",
      company: "Jeff Noir Inc.",
      rating: 4.6,
      reviews: 122,
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756414599/a1cd30a36b4bcc2e79f3b5ae028f37596a09a8e7_h3qava.png" },
    },
    {
      id: "2",
      name: "Cleaner",
      company: "Alima Inc.",
      rating: 4.5,
      reviews: 105,
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756414601/b605f84a6f15e77679eef2fa0f630595d38e8789_kqd0xp.png" },
    },
    {
      id: "3",
      name: "Deliveries",
      company: "GenZ Inc.",
      rating: 4.4,
      reviews: 98,
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756414600/a2a7ec34856556a97b69e6be75347d8373c28e03_xtqfrc.png" },
    },
  ];


  const smallimages1 = [
    {
      id: "1",
      name: "Handyman",
      company: "Jeff Noir Inc.",
      rating: 4.6,
      reviews: 122,
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756414599/a1cd30a36b4bcc2e79f3b5ae028f37596a09a8e7_h3qava.png" },
    },
    {
      id: "2",
      name: "Cleaner",
      company: "Alima Inc.",
      rating: 4.5,
      reviews: 105,
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756414601/b605f84a6f15e77679eef2fa0f630595d38e8789_kqd0xp.png" },
    },
    {
      id: "3",
      name: "Deliveries",
      company: "GenZ Inc.",
      rating: 4.4,
      reviews: 98,
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756414600/a2a7ec34856556a97b69e6be75347d8373c28e03_xtqfrc.png" },
    },
  ];
  const serviceproviders1 = [
    {
      id: 1,
      backgroundImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756415512/aabb1c3dfb191f9dcfca5ab1a174c21f27dbde5d_f8ukcx.png" },
      topLeftLogo: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1756416034/0b15e407479ee06d7a3865d7483144fead2e6fac_tkq1m1.png',
      heading: "THE EMPIRE",
      description: "How we built and online restaurant",
      bottomRightLogo: "",
    },
    {
      id: 2,
      backgroundImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756415512/aabb1c3dfb191f9dcfca5ab1a174c21f27dbde5d_f8ukcx.png" },
      topLeftLogo: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1756416034/0b15e407479ee06d7a3865d7483144fead2e6fac_tkq1m1.png',
      heading: "THE EMPIRE",
      description: "How we built and online restaurant",
      bottomRightLogo: "",
    },
    {
      id: 3,
      backgroundImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756415512/aabb1c3dfb191f9dcfca5ab1a174c21f27dbde5d_f8ukcx.png" },
      topLeftLogo: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1756416034/0b15e407479ee06d7a3865d7483144fead2e6fac_tkq1m1.png',
      heading: "THE EMPIRE",
      description: "How we built and online restaurant",
      bottomRightLogo: "",
    },
  ];
  const serviceproviders = [
    {
      id: 1,
      backgroundImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418293/e3f93cf0fea8ed8de2655b4014ca442d2e574017_k6gbq6.png" },
      topLeftLogo: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1756416034/0b15e407479ee06d7a3865d7483144fead2e6fac_tkq1m1.png',
      heading: "DIY",
      description: "Yes, actually you can",
      bottomRightLogo: "",
    },
    {
      id: 1,
      backgroundImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418293/e3f93cf0fea8ed8de2655b4014ca442d2e574017_k6gbq6.png" },
      topLeftLogo: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1756416034/0b15e407479ee06d7a3865d7483144fead2e6fac_tkq1m1.png',
      heading: "DIY",
      description: "Yes, actually you can",
      bottomRightLogo: "",
    },
    {
      id: 1,
      backgroundImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418293/e3f93cf0fea8ed8de2655b4014ca442d2e574017_k6gbq6.png" },
      topLeftLogo: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1756416034/0b15e407479ee06d7a3865d7483144fead2e6fac_tkq1m1.png',
      heading: "DIY",
      description: "Yes, actually you can",
      bottomRightLogo: "",
    },
  ];
  const serviceproviders3 = [
    {
      id: 1,
      backgroundImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418287/3101f3e2f655f22f0ab73cad498ae7bd9d87045d_okjbte.png" },
      topLeftLogo: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1756416034/0b15e407479ee06d7a3865d7483144fead2e6fac_tkq1m1.png',
      heading: "Trade",
      description: "Buy and Sell",
      bottomRightLogo: "",
    },
    {
      id: 1,
      backgroundImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418287/3101f3e2f655f22f0ab73cad498ae7bd9d87045d_okjbte.png" },
      topLeftLogo: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1756416034/0b15e407479ee06d7a3865d7483144fead2e6fac_tkq1m1.png',
      heading: "Trade",
      description: "Buy and Sell",
      bottomRightLogo: "",
    },
    {
      id: 1,
      backgroundImage: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418287/3101f3e2f655f22f0ab73cad498ae7bd9d87045d_okjbte.png" },
      topLeftLogo: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1756416034/0b15e407479ee06d7a3865d7483144fead2e6fac_tkq1m1.png',
      heading: "Trade",
      description: "Buy and Sell",
      bottomRightLogo: "",
    },
  ];
  // Service providers data
 

  // Jobs & Hustle data
  const jobsHustleData = [
    {
      id: "1",
      description: "Get certified and increase job opportunities",
      name: "Skilled workers",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418287/7fed533945185412cb23753bb228953ed289409e_bgajnc.png" },
    },
    {
      id: "2",
      description: "Opportunities for freelance",
      name: "Entrepreneurs ",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418290/f336512999fd7dd6d4a1e9a43dc73d03c8a08da7_mu7emj.png" },
    },
  ];

  // Market & Contracts data
  const marketContractsData = [
    {
      id: "1",
      description: "Open market",
      name: "Market for goods & services",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418291/e2bfb5ecac4f0c0f17c04c74a56d3edd5da12285_xw7tja.png" },
    },
    {
      id: "2",
      description: "Get contract for services that are outsourced",
      name: "Contracts",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418289/aa400a86768c4f12b56989b0dd5f2d2f0b041e52_tui84x.png" },
    },
  ];

  // Deals & Investment data
  const dealsInvestmentData = [
    {
      id: "1",
      description: "Get the best deals",
      name: "Deals",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418289/ddb2bb8271203ae48cfd8ae06dc8150cb5e07c4d_e5fyoc.png" },
    },
    {
      id: "2",
      description: "Invest smart. Acess right opportunities.",
      name: "Investments",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418287/d64076c04d49919bf598de64e8952322f17d4da2_pwa9sd.png" },
    },
  ];

  // Community & ESG data
  const communityEsgData = [
    {
      id: "1",
      description: "Building sustainable enterprises through cooperatives , Groups & Associations",
      name: "Hustler Nation",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418287/8d3c40fac9456249318aaa403b14f5315eae2ea5_mwovnz.png" },
    },
    {
      id: "2",
      description: "Sustainable development goals (SDGs)",
      name: "Environmental Social & Governance",
      imageDataUrl: { uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756418287/b2926c860792814b5c100ea1fb2814d425750bed_ecfa9g.png" },
    },
  ];


  const handleLogout = async () => {
    try {
      await clearAuth();
      await AsyncStorage.removeItem('@welcome_completed');
      dispatch(logout());
      navigation.navigate('Welcome');
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const isGuest = authState?.isGuest || false;
  const displayName = isGuest ? 'Guest' : userName;

  return (
    <ScrollView className="flex-1 bg-white">
      <Header userName={displayName} />
      <View className="flex-row justify-between items-center p-1">
        <View>
          <Text className="font-Interbold text-[16px]">BUSINESS</Text>
          <Text className="font-Intalic text-[14px] mt-3">What services are you looking for?</Text>
        </View>
        <View>
          <Text className="font-Interbold text-[8px] text-center">Dashboards</Text>
          <Image
            source={{
              uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756406072/2f5e0920a86bcee21f43ae4f4cfa136648d85b3f_er3s5j.png",
            }}
            style={{ width: 42, height: 42 }}
          />
        </View>
      </View>
      
      <View className="flex-row items-center border-[#D9D9D9] rounded-lg pl-2 mb-4 mx-1 mt-2" style={{ borderWidth: 1.5 }}>
        <TextInput
          placeholder="Search"
          placeholderTextColor={"#19253C"}
          className="flex-1 text-black text-[14px] font-Interbold"
        />
        <TouchableOpacity>
          <Image
            source={{
              uri: "https://res.cloudinary.com/dizs0asmy/image/upload/v1756406588/Vector_u0kbxr.png",
            }}
            className="w-5 h-5 m-2"
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      
      <InfoCards images={smallimages} />
      <AdBanner slides={serviceproviders1} />
      
      {/* Jobs & Hustle Section */}
         
      {/* Jobs & Hustle Section */}
      <View className="px-1">
        <TabSelector
          tabs={["JOBS", "HUSTLE"]}
          onTabChange={setJobsHustleTab}
          initialTab="JOBS"
        />
        <FeatureCards images={jobsHustleData} />
      </View>
      
      <Text className="font-Interbold text-[16px] m-1">YES, ACTUALLY I CAN</Text>
      <AdBanner slides={serviceproviders} />
      
      {/* Market & Contracts Section */}
      <View className="px-1">
        <TabSelector
          tabs={["MARKET", "CONTRACTS"]}
          onTabChange={setMarketContractsTab}
          initialTab="MARKET"
        />
        <FeatureCards images={marketContractsData} />
      </View>
      
      {/* Deals & Investment Section */}
      <View className="px-1">
        <TabSelector
          tabs={["DEALS", "INVESTMENT"]}
          onTabChange={setDealsInvestmentTab}
          initialTab="DEALS"
        />
        <FeatureCards images={dealsInvestmentData} />
      </View>
      <Text className="font-Interbold text-[16px] m-1">TRADING</Text>
      <AdBanner slides={serviceproviders3} />
      
      {/* Community & ESG Section */}
      <View className="px-1 mb-6">
        <TabSelector
          tabs={["COMMUNITY", "ESG"]}
          onTabChange={setCommunityEsgTab}
          initialTab="COMMUNITY"
        />
        <FeatureCards images={communityEsgData} />
      </View>
      {/* <TouchableOpacity 
          className="w-full bg-red-500 py-3 rounded-lg mb-20"
          onPress={handleLogout}
        >
          <Text className="text-white text-center text-lg font-semibold">Logout</Text>
        </TouchableOpacity> */}
    </ScrollView>
  );
};

export default HomeScreen;
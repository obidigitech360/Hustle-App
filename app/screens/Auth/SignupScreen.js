import React, { useState,useEffect,useRef,useCallback } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native'; // Explicitly import Text
import { setToken } from '../../utils/storage';
import { Ionicons } from '@expo/vector-icons'; // Import icon
import { MaterialIcons } from "@expo/vector-icons";
import { Controller, useForm } from "react-hook-form";
import RadioButton from "../../components/radiobuttons";
import { Platform } from 'react-native';
import { KeyboardAvoidingView } from 'react-native';
import {

  ScrollView,
  Alert,
  Image,
 
  Animated,
  StyleSheet,
  Modal,
  FlatList,
  Easing,
} from "react-native";

const countryCodes = {
  "Algeria": "+213",
  "Angola": "+244",
  "Benin": "+229",
  "Botswana": "+267",
  "Burkina Faso": "+226",
  "Burundi": "+257",
  "Cabo Verde (Cape Verde)": "+238",
  "Cameroon": "+237",
  "Central African Republic": "+236",
  "Chad": "+235",
  "Comoros": "+269",
  "Congo (Brazzaville)": "+242",
  "Congo (Kinshasa/DRC)": "+243",
  "Côte d'Ivoire (Ivory Coast)": "+225",
  "Djibouti": "+253",
  "Egypt": "+20",
  "Equatorial Guinea": "+240",
  "Eritrea": "+291",
  "Eswatini (Swaziland)": "+268",
  "Ethiopia": "+251",
  "Gabon": "+241",
  "Gambia": "+220",
  "Ghana": "+233",
  "Guinea": "+224",
  "Guinea-Bissau": "+245",
  "Kenya": "+254",
  "Lesotho": "+266",
  "Liberia": "+231",
  "Libya": "+218",
  "Madagascar": "+261",
  "Malawi": "+265",
  "Mali": "+223",
  "Mauritania": "+222",
  "Mauritius": "+230",
  "Morocco": "+212",
  "Mozambique": "+258",
  "Namibia": "+264",
  "Niger": "+227",
  "Nigeria": "+234",
  "Rwanda": "+250",
  "São Tomé and Príncipe": "+239",
  "Senegal": "+221",
  "Seychelles": "+248",
  "Sierra Leone": "+232",
  "Somalia": "+252",
  "South Africa": "+27",
  "South Sudan": "+211",
  "Sudan": "+249",
  "Tanzania": "+255",
  "Togo": "+228",
  "Tunisia": "+216",
  "Uganda": "+256",
  "Zambia": "+260",
  "Zimbabwe": "+263"
};

const extractProvinceCode = (provinceString) => {
  if (!provinceString) return '000';
  const match = provinceString.match(/\((\d{2,3})\)$/);
  return match ? match[1].padStart(3, '0') : '000';
};

// Updated PhoneNumberInput component

const extractCountryName = (fullString) => {
  if (!fullString) return '';
  return fullString.split(' (')[0].trim();
};

// Helper function to extract industry code
// Ensure this helper exists
const extractIndustryCode = (industry) => {
  if (!industry) return 'XXX';
  const match = industry.match(/\(([A-Z]{3})\)$/);
  return match ? match[1] : 'XXX';
};
const extractOrgTypeCode = (orgType) => {
  const orgTypeCodes = {
    "serviceProvider": "SP",
    "offtakePartner": "OP",
    "inputSupplier": "IS",
    "developmentPartner": "DP",
    "education": "ED",
    "institution": "IN",
    "community": "CM",
    "investor": "IV"
  };
  return orgTypeCodes[orgType] || "OT";
};
// Updated PhoneNumberInput component
const PhoneNumberInput = ({ control, selectedCountry, name, onPhoneChange }) => {
  const phoneInputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  const getCountryCode = () => {
    if (!selectedCountry) return "+254";
    const countryName = extractCountryName(selectedCountry);
    return countryCodes[countryName] || "+254";
  };


  const countryCode = getCountryCode();
  const allowedDigits = 15 - countryCode.length;

  return (
    <View className="flex-row items-center mb-2 bg-[#F3F5F5]">
      <Text className="mr-2 bg-[#102640] p-4 shadow-lg shadow-black/40 rounded-tl-lg rounded-bl-lg text-white font-Interbold">
        {countryCode}
      </Text>

      <View className="flex-1 relative">
      <Controller
        control={control}
        name={name}
        rules={{
          required: "Phone number is required",
          pattern: {
            value: new RegExp(`^\\${countryCode}\\d{${allowedDigits}}$`),
            message: `Phone number must be exactly ${allowedDigits} digits after ${countryCode}`
          }
        }}
          render={({ field: { onChange, value } }) => {
            const displayValue = value ? value.replace(countryCode, "") : "";
            const showLabel = isFocused || displayValue.length > 0;

            return (
              <View className="relative h-12 justify-center">
                {showLabel && (
                  <Text className="absolute top-0 left-0 font-Inmedium text-[12px] text-black">
                    Mobile Number
                  </Text>
                )}
                <TextInput
                  ref={phoneInputRef}
                  value={displayValue}
                  placeholder={showLabel ? "" : "Mobile Number"}
                  placeholderTextColor={"black"}

                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onChangeText={(text) => {
                    const cleanedText = text.replace(/\D/g, "").slice(0, allowedDigits);
                    // FIX: Ensure valid phone number format
                    if (cleanedText.length > 0) {
                      const fullNumber = `${countryCode}${cleanedText}`;
                      onChange(fullNumber);
                    } else {
                      onChange(""); // Set empty string instead of null
                    }
                  }}
                  keyboardType="phone-pad"
                  className={`font-Interbold text-[12px]  text-base ${showLabel ? "pt-4 pb-1" : "py-2"
                    }`}
                />
              </View>
            );
          }}
        />
      </View>
    </View>
  );
};


const SignupScreen = ({ navigation, updateAuthState }) => {
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const [generatedId, setGeneratedId] = useState(
    isIndividualSelected ? "MH------------I" : "MH------------O"
  );
    // Update form handler

  // State for all form fields
  const [formData, setFormData] = useState({
    name: '',
    surName: '',
    email: '',
    password: '',
    phone: '',
    country: '',
    province: '',
    constituency: '',
    industry: '',
    
    orgName: '',
    orgEmail: '',
    orgPassword: '',
    orgPhone: '',
    orgCountry: '',
    orgProvince: '',
    orgConstituency: '',
    orgType: ''
  });


// Initialize with placeholder

  
  // NEW: Organization type state
  const [selectedOrgType, setSelectedOrgType] = useState("");
  const [isOrgTypeModalVisible, setOrgTypeModalVisible] = useState(false);
  
const orgTypes = [
  "association",
  "cooperative",
  "contact",
  "developmentPartner",
  "education",
  "inputSupplier",
  "institution",
  "investor",
  "offtakePartner",
  "serviceProvider"
];

const orgTypeLabels = {
  "association": "Association (ASS)",
  "cooperative": "Cooperative (COO)",
  "contact": "Contact (CON)",
  "developmentPartner": "Development Partner (DEP)",
  "education": "Education (EDU)",
  "inputSupplier": "Inputs Supplier (IPS)",
  "institution": "Institution (INS)",
  "investor": "Investor (IV)",
  "offtakePartner": "Offtake Partner (OFP)",
  "serviceProvider": "Service Provider (SER)"
};


  const toggleOrgTypeModal = () => setOrgTypeModalVisible(!isOrgTypeModalVisible);

  const handleOrgTypeSelect = (orgType) => {
    setValue("orgType", orgType); // Set form value directly
    setOrganizationData(prev => ({...prev, orgType}));
   
    setSelectedOrgType(orgType);
    toggleOrgTypeModal();
  };

  const renderOrgTypeModal = () => (
    <Modal visible={isOrgTypeModalVisible} transparent={true} animationType="slide">
      <View className="flex-1 justify-center items-center bg-black/60">
        <View className="p-5 rounded-lg w-4/5 relative mt-10 mb-20">
          <TouchableOpacity onPress={toggleOrgTypeModal} className="absolute top-3 right-3">
            <MaterialIcons name="close" size={26} color="#fff" />
          </TouchableOpacity>
          <Text className="text-[20px] mt-2 mb-2 text-white font-Interbold">Organization Type</Text>
          <FlatList
            data={orgTypes}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handleOrgTypeSelect(item)}
                className="p-3"
                style={{ backgroundColor: "#FFFFFF", padding: 13, marginBottom: 10, borderRadius: 7 }}
              >
                <View className="flex-row items-center space-x-2">
                  <Text className="text-base text-black font-Inmedium">{orgTypeLabels[item]}</Text>
                  {selectedOrgType === item && (
                    <Ionicons name="checkmark-circle" size={24} color="#03897B" style={{ marginLeft: 'auto' }} />
                  )}
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );


  // Fix 1: Remove redundant orgCountry, orgProvince, etc. states

  
  // Fix 2: Separate state for industry and orgType

  
  // ... other existing states ...
  const [individualData, setIndividualData] = useState({
    name: '',
    surName: '',
    email: '',
    password: '',
    phone: '',
    country: '',
    province: '',
    constituency: '',
    stockType: '',
    industry: ''  // Added industry for individuals
  });

  const [organizationData, setOrganizationData] = useState({
    orgName: '',
    orgEmail: '',
    orgPassword: '',
    orgPhone: '',
    orgCountry: '',
    orgProvince: '',
    orgConstituency: '',
    industry: '', // Industry for organizations
    orgType: ''
  });

// Helper function to extract numeric code from string
const extractCode = (str) => {
  if (!str) return '';
  const match = str.match(/\(([A-Z0-9]+)\)$/);
  return match ? match[1] : '';
};

// Main ID generation function
const generateId = useCallback(() => {
  const formValues = getValues(); // Renamed to formValues
  if (isIndividualSelected) {
    const countryCode = extractCode(selectedCountry) || '254';
    const provinceCode = extractProvinceCode(selectedProvince) || '000';
    // ADDED: Extract industry code for individuals
    const industryCode = extractIndustryCode(individualData.industry) || 'XXX'; 
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    return `MH${countryCode}${provinceCode}${industryCode}${randomNum}-I`;
  }
  
  if (isOrganizationSelected) {
    const countryCode = extractCode(orgCountry) || '254';
    const provinceCode = extractProvinceCode(orgProvince) || '000';
    const industryCode = extractIndustryCode(organizationData.industry) || 'XXX';
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    return `MH${countryCode}${provinceCode}${industryCode}${randomNum}-O`;
  }
  
  return "MH-ERROR-GEN";
}, [
  isIndividualSelected,
  isOrganizationSelected,
  selectedCountry,
  selectedProvince,  // Now included
  orgCountry,
  orgProvince,       // Now included
  individualData.industry,
  organizationData.industry
]);

// Update ID whenever dependencies change
useEffect(() => {
  const newId = generateId();
  setGeneratedId(newId);
}, [
  generateId,
  individualData.industry,  // Added
  organizationData.industry
]);



  useEffect(() => {
    setGeneratedId(generateId());
  }, [generateId, organizationData.industry]); // Add industry as dependency

  // Update ID when relevant state changes


  // Update ID whenever any relevant state changes
  useEffect(() => {
    const timer = setTimeout(() => {
      const newId = generateId();
      setGeneratedId(newId);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [
    isIndividualSelected,
    isOrganizationSelected,
    individualData.country,
    selectedProvince,  // Now included
    individualData.province,
    organizationData.orgCountry,
    organizationData.orgProvince,
    organizationData.industry,
    orgProvince,       // Now included
    organizationData.orgType
  ]);


  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };
  // Add this new function for extracting province/region names
  const extractRegionName = (fullString) => {
    if (!fullString) return '';
    // Handle both formats: "Province (123)" and "Province"
    const match = fullString.match(/(.+?)\s*\(?\d*\)?$/);
    return match ? match[1].trim() : fullString;
  };
  const extractIndustryName = (industry) => {
    if (!industry) return '';
    // Extract only the name part before the parentheses
    const match = industry.match(/^([^(]+)/);
    return match ? match[0].trim() : industry;
  };
  const extractOrgTypeName = (orgType) => {
    const orgTypeLabels = {
      "association": "Association",
      "cooperative": "Cooperative",
      "contact": "Contact",
      "developmentPartner": "Development Partner",
      "education": "Education",
      "inputSupplier": "Input Supplier",
      "institution": "Institution",
      "investor": "Investor",
      "offtakePartner": "Offtake Partner",
      "serviceProvider": "Service Provider"
    };
    return orgTypeLabels[orgType] || "Other";
  };
  const getCountryWithCode = (countryName) => {
    const code = countryCodes[countryName] || "+254";
    return `${countryName} (${code})`;
  };
  const formatRegionCode = (regionString) => {
    if (!regionString) return '000';
    const match = regionString.match(/\((\d{1,3})\)$/);
    if (match) {
      const code = match[1].padStart(3, '0');
      const name = regionString.split(' (')[0].trim();
      return `${name} (${code})`;
    }
    return regionString;
  };
  
  const handleSignup = async () => {
    if (isSubmitting) return; // Prevent multiple submissions
    setIsSubmitting(true); // Disable button
    
    // Get form values
    const formValues = getValues();
    
    const email = isIndividualSelected 
      ? (formValues.email || '').trim() 
      : (formValues.orgEmail || '').trim();
  
    if (!email) {
      Alert.alert("Email Required", "Please enter an email address");
      setIsSubmitting(false);
      return;
    }
    
    if (!validateEmail(email)) {
      Alert.alert("Invalid Email", "Please enter a valid email address");
      setIsSubmitting(false);
      return;
    }
  
    try {
      const baseUrl = "http://192.168.18.108:5000";
      let signupData;
    
      // Prepare signup data based on account type
      if (isIndividualSelected) {
        signupData = {
          platform: "app",
          account_type: "individual",
          name: formValues.name,
          surname: formValues.surName,
          email: email,
          mobile_number: formValues.phone,
          password: formValues.password,
          country: `${extractCountryName(formValues.country)} ${countryCodes[extractCountryName(formValues.country)]}`,
          region: formatRegionCode(formValues.province),
          industry_type: formValues.industry,
        };
      } else {
        signupData = {
          platform: "app",
          account_type: "organization",
          name: formValues.orgName,
          surname: "N/A",
          email: email,
          mobile_number: formValues.orgPhone,
          password: formValues.orgPassword,
          country: `${extractCountryName(formValues.orgCountry)} ${countryCodes[extractCountryName(formValues.orgCountry)]}`,
          region: formatRegionCode(formValues.orgProvince),
          industry_type: formValues.industry,
          organization_type: extractOrgTypeName(formValues.orgType) || "N/A",
        };
      }
  
      // Log the signup payload
      console.log("Sending signup data:", JSON.stringify(signupData, null, 2));
      
      const response = await fetch(`${baseUrl}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });
    
      if (!response.ok) {
        const errorData = await response.json();
        console.log("Backend error response:", errorData);
        throw new Error(errorData.message || "Signup failed");
      }
  
      const responseData = await response.json();
      console.log("Signup successful response:", responseData);
  
      // Store user data in AsyncStorage
      if (responseData.user) {
        await setUserData(responseData.user);
        
        // If your API returns a token, store it
        if (responseData.token) {
          await setToken(responseData.token);
        }
  
        // Update auth state if needed
        if (updateAuthState) {
          updateAuthState({
            loggedIn: true,
            isGuest: false
          });
        }
      }
      
      // Navigate to OTP verification
      navigation.navigate("OTPVerification", { 
        email,
        userData: responseData.user // Pass user data to OTP screen if needed
      });
  
    } catch (err) {
      console.error("Signup error:", err);
      
      if (err.message.includes("duplicate key")) {
        Alert.alert("Email Exists", "This email is already registered");
      } else if (err.message.includes("No recipients defined")) {
        Alert.alert("Email Error", "Email address is invalid or missing");
      } else {
        Alert.alert("Signup Failed", err.message || "Please try again.");
      }
    } finally {
      setIsSubmitting(false); // Re-enable button
    }
  };


  // React Hook Form setup
  const { control, handleSubmit, formState: { errors }, setValue, watch, getValues } = useForm({
    defaultValues: {
      name: '',
      surName: '',
      email: '',
      password: '',
      phone: '',
      country: '',
      province: '',
      constituency: '',
      industry: '',
      orgName: '',
      orgEmail: '',
      orgPassword: '',
      orgPhone: '',
      orgCountry: '',
      orgProvince: '',
      orgConstituency: '',
      orgType: ''
    }
  });
  const [selectedRole, setSelectedRole] = useState("Organization");
  const [selectedOptions, setSelectedOptions] = useState({
    serviceProvider: "",
    offtakePartner: "",
    inputSupplier: "",
    developmentPartner: "",
    education: "",
    institution: "",
    community: "",
    investor: "",
  });
  const [selectedCountry, setSelectedCountry] = useState(""); // Farmer's selected country
  const [orgCountry, setOrgCountry] = useState(""); // Organization's selected country
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedConstituency, setSelectedConstituency] = useState("");
  const [orgProvince, setOrgProvince] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+254"); // Default to Kenya's code
  const [showCountryCodeDropdown, setShowCountryCodeDropdown] = useState(false);
  // Watch country selection changes
  const watchedCountry = watch("country");
  const watchedOrgCountry = watch("orgCountry");
  const countryCodes = {
    "Algeria": "+213",
    "Angola": "+244",
    "Benin": "+229",
    "Botswana": "+267",
    "Burkina Faso": "+226",
    "Burundi": "+257",
    "Cabo Verde (Cape Verde)": "+238",
    "Cameroon": "+237",
    "Central African Republic": "+236",
    "Chad": "+235",
    "Comoros": "+269",
    "Congo (Brazzaville)": "+242",
    "Congo (Kinshasa/DRC)": "+243",
    "Côte d'Ivoire (Ivory Coast)": "+225",
    "Djibouti": "+253",
    "Egypt": "+20",
    "Equatorial Guinea": "+240",
    "Eritrea": "+291",
    "Eswatini (Swaziland)": "+268",
    "Ethiopia": "+251",
    "Gabon": "+241",
    "Gambia": "+220",
    "Ghana": "+233",
    "Guinea": "+224",
    "Guinea-Bissau": "+245",
    "Kenya": "+254",
    "Lesotho": "+266",
    "Liberia": "+231",
    "Libya": "+218",
    "Madagascar": "+261",
    "Malawi": "+265",
    "Mali": "+223",
    "Mauritania": "+222",
    "Mauritius": "+230",
    "Morocco": "+212",
    "Mozambique": "+258",
    "Namibia": "+264",
    "Niger": "+227",
    "Nigeria": "+234",
    "Rwanda": "+250",
    "São Tomé and Príncipe": "+239",
    "Senegal": "+221",
    "Seychelles": "+248",
    "Sierra Leone": "+232",
    "Somalia": "+252",
    "South Africa": "+27",
    "South Sudan": "+211",
    "Sudan": "+249",
    "Tanzania": "+255",
    "Togo": "+228",
    "Tunisia": "+216",
    "Uganda": "+256",
    "Zambia": "+260",
    "Zimbabwe": "+263"
  };


  const getNamePart = (fullString) => {
    if (!fullString) return '';
    return fullString.split(' (')[0];
  };
  const [currentConstituencies, setCurrentConstituencies] = useState([]);

  // Helper functions

  const handlePhoneNumberChange = (text, fieldName) => {
    // Remove any non-digit characters
    const cleanedText = text.replace(/\D/g, '');

    // If the field is being cleared, return empty string
    if (cleanedText === '') {
      return '';
    }

    // Format the phone number with country code
    return `${countryCode} ${cleanedText}`;
  };
  const getProvincesForCountry = (country) => {
    const countryName = getNamePart(country);

    // Check all country data arrays
    const allCountryData = [
      ...southAfricaProvinces,
      ...kenyaProvinces,
      ...namibiaProvinces,
      ...angolaProvinces,
      ...botswanaProvinces,
      ...burundiProvinces,
      ...eswatiniRegions,
      ...ethiopiaRegions,
      ...ghanaRegions,
      ...lesothoDistricts,
      ...malawiRegions,
      ...mozambiqueProvinces,
      ...nigeriaRegions,
      ...rwandaProvinces,
      ...senegalRegions,
      ...tanzaniaRegions,
      ...ugandaRegions,
      ...zambiaProvinces,
      ...zimbabweProvinces,
      ...congodemocraticrepublicProvinces,
      ...cotedivorie
    ];

    // Find the country in any of the data arrays
    const countryData = allCountryData.find(data =>
      getNamePart(data.province || data.name || data.region || data.district) === countryName
    );

    if (countryData) {
      return countryData.constituencies || [];
    }

    // If not found in the main arrays, check specific country formats
    if (countryName === "South Africa") {
      return southAfricaProvinces.map(p => p.province);
    } else if (countryName === "Kenya") {
      return kenyaProvinces.map(p => p.name);
    } else if (countryName === "Namibia") {
      return namibiaProvinces.map(p => p.province);
    } else if (countryName === "Angola") {
      return angolaProvinces.map(p => p.province);
    } else if (countryName === "Botswana") {
      return botswanaProvinces.map(p => p.province);
    } else if (countryName === "Burundi") {
      return burundiProvinces.map(p => p.province);
    } else if (countryName === "Eswatini") {
      return eswatiniRegions.map(p => p.province);
    } else if (countryName === "Ethiopia") {
      return ethiopiaRegions.map(p => p.province);
    } else if (countryName === "Ghana") {
      return ghanaRegions.map(p => p.region);
    } else if (countryName === "Lesotho") {
      return lesothoDistricts.map(p => p.district);
    } else if (countryName === "Malawi") {
      return malawiRegions.map(p => p.region);
    } else if (countryName === "Mozambique") {
      return mozambiqueProvinces.map(p => p.province);
    } else if (countryName === "Nigeria") {
      return nigeriaRegions.map(p => p.region);
    } else if (countryName === "Rwanda") {
      return rwandaProvinces.map(p => p.province);
    } else if (countryName === "Senegal") {
      return senegalRegions.map(p => p.region);
    } else if (countryName === "Tanzania") {
      return tanzaniaRegions.map(p => p.region);
    } else if (countryName === "Uganda") {
      return ugandaRegions.map(p => p.region);
    } else if (countryName === "Zambia") {
      return zambiaProvinces.map(p => p.province);
    } else if (countryName === "Zimbabwe") {
      return zimbabweProvinces.map(p => p.province);
    } else if (countryName === "Democratic Republic of the Congo") {
      return congodemocraticrepublicProvinces.map(p => p.province);
    } else if (countryName === "Côte d'Ivoire") {
      return cotedivorie.map(p => p.region);
    }

    return [];
  };
  const countryCodesList = [
    { name: "Algeria", code: "+213" },
    { name: "Angola", code: "+244" },
    { name: "Benin", code: "+229" },
    { name: "Botswana", code: "+267" },
    { name: "Burkina Faso", code: "+226" },
    { name: "Burundi", code: "+257" },
    { name: "Cabo Verde (Cape Verde)", code: "+238" },
    { name: "Cameroon", code: "+237" },
    { name: "Central African Republic", code: "+236" },
    { name: "Chad", code: "+235" },
    { name: "Comoros", code: "+269" },
    { name: "Congo (Brazzaville)", code: "+242" },
    { name: "Congo (Kinshasa/DRC)", code: "+243" },
    { name: "Côte d'Ivoire (Ivory Coast)", code: "+225" },
    { name: "Djibouti", code: "+253" },
    { name: "Egypt", code: "+20" },
    { name: "Equatorial Guinea", code: "+240" },
    { name: "Eritrea", code: "+291" },
    { name: "Eswatini (Swaziland)", code: "+268" },
    { name: "Ethiopia", code: "+251" },
    { name: "Gabon", code: "+241" },
    { name: "Gambia", code: "+220" },
    { name: "Ghana", code: "+233" },
    { name: "Guinea", code: "+224" },
    { name: "Guinea-Bissau", code: "+245" },
    { name: "Kenya", code: "+254" },
    { name: "Lesotho", code: "+266" },
    { name: "Liberia", code: "+231" },
    { name: "Libya", code: "+218" },
    { name: "Madagascar", code: "+261" },
    { name: "Malawi", code: "+265" },
    { name: "Mali", code: "+223" },
    { name: "Mauritania", code: "+222" },
    { name: "Mauritius", code: "+230" },
    { name: "Morocco", code: "+212" },
    { name: "Mozambique", code: "+258" },
    { name: "Namibia", code: "+264" },
    { name: "Niger", code: "+227" },
    { name: "Nigeria", code: "+234" },
    { name: "Rwanda", code: "+250" },
    { name: "São Tomé and Príncipe", code: "+239" },
    { name: "Senegal", code: "+221" },
    { name: "Seychelles", code: "+248" },
    { name: "Sierra Leone", code: "+232" },
    { name: "Somalia", code: "+252" },
    { name: "South Africa", code: "+27" },
    { name: "South Sudan", code: "+211" },
    { name: "Sudan", code: "+249" },
    { name: "Tanzania", code: "+255" },
    { name: "Togo", code: "+228" },
    { name: "Tunisia", code: "+216" },
    { name: "Uganda", code: "+256" },
    { name: "Zambia", code: "+260" },
    { name: "Zimbabwe", code: "+263" }
  ];


  const getConstituenciesForProvince = (country, province) => {
    const countryName = getNamePart(country);
    const provinceName = getNamePart(province);

    // Check all country data arrays
    const allCountryData = [
      ...southAfricaProvinces,
      ...kenyaProvinces,
      ...namibiaProvinces,
      ...angolaProvinces,
      ...botswanaProvinces,
      ...burundiProvinces,
      ...eswatiniRegions,
      ...ethiopiaRegions,
      ...ghanaRegions,
      ...lesothoDistricts,
      ...malawiRegions,
      ...mozambiqueProvinces,
      ...nigeriaRegions,
      ...rwandaProvinces,
      ...senegalRegions,
      ...tanzaniaRegions,
      ...ugandaRegions,
      ...zambiaProvinces,
      ...zimbabweProvinces,
      ...congodemocraticrepublicProvinces,
      ...cotedivorie
    ];

    // Find the province in any of the data arrays
    const provinceData = allCountryData.find(data =>
      getNamePart(data.province || data.name || data.region || data.district) === provinceName
    );

    if (provinceData && provinceData.constituencies) {
      return provinceData.constituencies;
    }

    // If not found in the main arrays, check specific country formats
    if (countryName === "South Africa") {
      const provinceObj = southAfricaProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.constituencies || [];
    } else if (countryName === "Kenya") {
      const provinceObj = kenyaProvinces.find(p => getNamePart(p.name) === provinceName);
      return provinceObj?.constituencies || [];
    } else if (countryName === "Namibia") {
      const provinceObj = namibiaProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.constituencies || [];
    } else if (countryName === "Angola") {
      const provinceObj = angolaProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.constituencies || [];
    } else if (countryName === "Botswana") {
      const provinceObj = botswanaProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.constituencies || [];
    } else if (countryName === "Burundi") {
      const provinceObj = burundiProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.constituencies || [];
    } else if (countryName === "Eswatini") {
      const provinceObj = eswatiniRegions.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.constituencies || [];
    } else if (countryName === "Ethiopia") {
      const provinceObj = ethiopiaRegions.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.constituencies || [];
    } else if (countryName === "Ghana") {
      const provinceObj = ghanaRegions.find(p => getNamePart(p.region) === provinceName);
      return provinceObj?.districts || [];
    } else if (countryName === "Lesotho") {
      const provinceObj = lesothoDistricts.find(p => getNamePart(p.district) === provinceName);
      return provinceObj?.constituencies || [];
    } else if (countryName === "Malawi") {
      const provinceObj = malawiRegions.find(p => getNamePart(p.region) === provinceName);
      return provinceObj?.districts || [];
    } else if (countryName === "Mozambique") {
      const provinceObj = mozambiqueProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.districts || [];
    } else if (countryName === "Nigeria") {
      const provinceObj = nigeriaRegions.find(p => getNamePart(p.region) === provinceName);
      return provinceObj?.states || [];
    } else if (countryName === "Rwanda") {
      const provinceObj = rwandaProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.districts || [];
    } else if (countryName === "Senegal") {
      const provinceObj = senegalRegions.find(p => getNamePart(p.region) === provinceName);
      return provinceObj?.departments || [];
    } else if (countryName === "Tanzania") {
      const provinceObj = tanzaniaRegions.find(p => getNamePart(p.region) === provinceName);
      return provinceObj?.districts || [];
    } else if (countryName === "Uganda") {
      const provinceObj = ugandaRegions.find(p => getNamePart(p.region) === provinceName);
      return provinceObj?.districts || [];
    } else if (countryName === "Zambia") {
      const provinceObj = zambiaProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.districts || [];
    } else if (countryName === "Zimbabwe") {
      const provinceObj = zimbabweProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.districts || [];
    } else if (countryName === "Democratic Republic of the Congo") {
      const provinceObj = congodemocraticrepublicProvinces.find(p => getNamePart(p.province) === provinceName);
      return provinceObj?.territories || [];
    } else if (countryName === "Côte d'Ivoire") {
      const provinceObj = cotedivorie.find(p => getNamePart(p.region) === provinceName);
      return provinceObj?.districts || [];
    }

    return [];
  };


  // Updated handlers
  const handleProvinceSelect = (province) => {
    setSelectedProvince(province);
    setIndividualData(prev => ({...prev, province}));
    setValue('province', province);
    const constituencies = getConstituenciesForProvince(individualData.country, province);
    setCurrentConstituencies(constituencies);
    toggleProvinceModal();
  };
  
  const toggleConstituencyModal = () => {
    if (!isConstituencyModalVisible && selectedProvince) {
      const constituencies = getConstituenciesForProvince(selectedCountry, selectedProvince);
      setCurrentConstituencies(constituencies);
    }
    setConstituencyModalVisible(!isConstituencyModalVisible);
  };

  // Organization handlers
  const handleOrgProvinceSelect = (province) => {
    setOrgProvince(province);
    setValue('orgProvince', province);
    setOrganizationData(prev => ({...prev, orgProvince: province}));
   
    const constituencies = getConstituenciesForProvince(orgCountry, province);
    setCurrentConstituencies(constituencies);
    toggleOrgProvinceModal();
  };

  const toggleOrgConstituencyModal = () => {
    if (!isOrgConstituencyModalVisible && orgProvince) {
      const constituencies = getConstituenciesForProvince(orgCountry, orgProvince);
      setCurrentConstituencies(constituencies);
    }
    setOrgConstituencyModalVisible(!isOrgConstituencyModalVisible);
  };

  // Update province modals to use dynamic data
  const renderProvinceModal = (isVisible, toggle, country, handler) => (
    <Modal visible={isVisible} transparent={true} animationType="slide">
      <View className="flex-1 justify-center items-center bg-black/60">
        <View className="p-5 rounded-lg w-4/5 relative mt-10 mb-20">
          <TouchableOpacity onPress={toggle} className="absolute top-3 right-3">
            <MaterialIcons name="close" size={26} color="#fff" />
          </TouchableOpacity>
          <Text className="text-[20px] mt-2 mb-2 text-white font-Interbold">Province</Text>
          <FlatList
            data={getProvincesForCountry(country)}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
              onPress={() => handler(item)}
              className="p-3"
              style={{ backgroundColor: "#FFFFFF", padding: 13, marginBottom: 10, borderRadius: 7 }}
            >
              <View className="flex-row items-center space-x-2">
                <Image
                  source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1737215476/location_x1ptxu.png' }}
                  className="w-4 h-4"
                />
                <Text className="text-base text-black font-Inmedium">
                  {extractRegionName(item)} {/* CHANGED HERE */}
                </Text>
                {(selectedProvince === item || orgProvince === item) && (
                  <Ionicons name="checkmark-circle" size={24} color="#03897B" style={{ marginLeft: 'auto' }} />
                )}
              </View>
            </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );

  // Update constituency modals
  const renderConstituencyModal = (isVisible, toggle, handler, title) => (
    <Modal visible={isVisible} transparent={true} animationType="slide">
      <View className="flex-1 justify-center items-center bg-black/60">
        <View className="p-5 rounded-lg w-4/5 relative mt-10 mb-20">
          <TouchableOpacity onPress={toggle} className="absolute top-3 right-3">
            <MaterialIcons name="close" size={26} color="#fff" />
          </TouchableOpacity>
          <Text className="text-[20px] mt-2 mb-2 text-white font-Interbold">{title}</Text>
          <FlatList
            data={currentConstituencies}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handler(item)}
                className="p-3"
                style={{ backgroundColor: "#FFFFFF", padding: 13, marginBottom: 10, borderRadius: 7 }}
              >
                <View className="flex-row items-center space-x-2">
                  <Image
                    source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1737215476/location_x1ptxu.png' }}
                    className="w-4 h-4"
                  />
                  <Text className="text-base text-black font-Inmedium">{item}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );
  

  const [orgConstituency, setOrgConstituency] = useState("");
  // Farmer modals
  const [isProvinceModalVisible, setProvinceModalVisible] = useState(false);
  const [isConstituencyModalVisible, setConstituencyModalVisible] = useState(false);

  // Organization modals
  const [isOrgProvinceModalVisible, setOrgProvinceModalVisible] = useState(false);
  const [isOrgConstituencyModalVisible, setOrgConstituencyModalVisible] = useState(false);
  const provinces =
    [
      "Kunene (01)",
      "Omusati (02)",
      "Oshana (03)",
      "Ohangwena (04)",
      "Oshikoto (05)",
      "Kavango East (06)",
      "Zambezi  (07)",
      "Erongo (08)",
      "Otjozondjupa (09)",
      "Omaheke (10)",
      "Khomas (11)",
      "Hardap (12)",
      "Karas (13)",
      "Kavango West (14)",

    ];
  const southAfricaProvinces = [
    {
      province: "Gauteng (01)",
      constituencies: [
        "City of Johannesburg (001)",
        "City of Tshwane (002)",
        "Ekurhuleni (003)",
        "Sedibeng (004)",
        "West Rand (005)",
        "Emfuleni (006)",
        "Lesedi (007)",
        "Merafong City (008)",
        "Midvaal (009)",
        "Mogale City (010)",
        "Randfontein (011)",
        "Westonaria (012)"
      ]
    },
    {
      province: "Eastern Cape (02)",
      constituencies: [
        "Buffalo City Metropolitan (013)",
        "Nelson Mandela Bay (014)",
        "Alfred Nzo District (015)",
        "Amathole District (016)",
        "Cacadu District (018)",
        "Chris Hani District (019)",
        "Joe Gqabi (020)",
        "OR Tambo District (022)",
        "Amahlathi (023)",
        "Baviaans (024)",
        "Blue Crane Route (025)",
        "Buffalo City (026)",
        "Camdeboo (027)",
        "Elundini (028)",
        "Emalahleni (029)",
        "Engcobo (030)",
        "Gariep (031)",
        "Great Kei (032)",
        "Ikwezi (033)",
        "Ingquza Hill (034)",
        "Inkwanca (035)",
        "Intsika Yethu (036)",
        "Inxuba Yethemba (037)",
        "King Sabata Dalindyebo (038)",
        "Kou-Kamma (039)",
        "Kouga (040)",
        "Lukhanji (041)",
        "Makana (042)",
        "Maletswai (043)",
        "Matatiele (044)",
        "Mbhashe (045)",
        "Mbizana (046)",
        "Mhlontlo (047)",
        "Mnquma Local (048)",
        "Ndlambe Local (049)",
        "Ngqushwa (050)",
        "Nkonkobe (051)",
        "Ntabankulu (052)",
        "Nxuba Local (053)",
        "Nyandeni (054)",
        "Port St Johns (055)",
        "Sakhisizwe (056)",
        "Senqu Local (057)",
        "Sundays River Valley (058)",
        "Tsolwana Local (059)",
        "Umzimvubu (060)"
      ]
    },
    {
      province: "Limpopo (03)",
      constituencies: [
        "Capricorn (061)",
        "Mopani (062)",
        "Sekhukhune (063)",
        "Vhembe (064)",
        "Waterberg (065)",
        "Aganang (066)",
        "Ba-Phalaborwa (067)",
        "Bela-Bela (068)",
        "Blouberg (069)",
        "Elias Motsoaledi (070)",
        "Ephraim Mogale (071)",
        "Fetakgomo (072)",
        "Greater Giyani (073)",
        "Greater Letaba (074)",
        "Greater Tubatse (075)",
        "Greater Tzaneen (076)",
        "Lepelle-Nkumpi (077)",
        "Lephalale (078)",
        "Makhado (079)",
        "Makhuduthamaga (080)",
        "Maruleng (081)",
        "Modimolle (082)",
        "Mogalakwena (083)",
        "Molemole (084)",
        "Mookgophong (085)",
        "Musina (086)",
        "Mutale (087)",
        "Polokwane (088)",
        "Thabazimbi (089)",
        "Thulamela (090)"
      ]
    },
    {
      province: "KwaZulu-Natal (04)",
      constituencies: [
        "eThekwini (091)",
        "Amajuba (092)",
        "iLembe (094)",
        "Sisonke (095)",
        "Ugu (096)",
        "uMgungundlovu (097)",
        "uMkhanyakude (098)",
        "uMzinyathi (099)",
        "uThukela (100)",
        "uThungulu (101)",
        "Zululand (102)",
        "Abaqulusi (103)",
        "Dannhauser (104)",
        "eDumbe (105)",
        "eMadlangeni (106)",
        "Emnambithi/Ladysmith (107)",
        "Endumeni Local (108)",
        "Ezingoleni (109)",
        "Greater Kokstad (110)",
        "Hibiscus Coast (111)",
        "Hlabisa (112)",
        "Imbabazane (113)",
        "Impendle (114)",
        "Indaka (115)",
        "Ingwe (116)",
        "Jozini (117)",
        "KwaDukuza (118)",
        "KwaSani (119)",
        "Mandeni (120)",
        "Maphumulo (121)",
        "Mbonambi (122)",
        "Mkhambathini (123)",
        "Mpofana (124)",
        "Msinga (125)",
        "Msunduzi (126)",
        "Mthonjaneni (127)",
        "Mtubatuba (128)",
        "Ndwedwe (129)",
        "Newcastle (130)",
        "Nkandla (131)",
        "Nongoma (132)",
        "Nquthu (133)",
        "Ntambanana (134)",
        "Okhahlamba (135)",
        "Richmond (136)",
        "The Big Five False Bay (137)",
        "Ubuhlebezwe (138)",
        "Ulundi (139)",
        "Umdoni (140)",
        "uMhlabuyalingana (141)",
        "uMhlathuze (142)",
        "uMlalazi (143)",
        "uMngeni (144)",
        "uMshwathi (145)",
        "Umtshezi (146)",
        "uMuziwabantu (147)",
        "Umvoti (148)",
        "Umzimkhulu (149)",
        "Umzumbe (150)",
        "uPhongolo (151)",
        "Vulamehlo (152)"
      ]
    },
    {
      province: "Mpumalanga (05)",
      constituencies: [
        "Ehlanzeni (153)",
        "Gert Sibande (154)",
        "Nkangala (155)",
        "Albert Luthuli (156)",
        "Bushbuckridge (157)",
        "Dipaleseng (158)",
        "Dr JS Moroka (159)",
        "Emakhazeni (160)",
        "Emalahleni (161)",
        "Govan Mbeki (162)",
        "Lekwa (163)",
        "Mbombela (164)",
        "Mkhondo (165)",
        "Msukaligwa (166)",
        "Nkomazi (167)",
        "Pixley Ka Seme (168)",
        "Steve Tshwete (169)",
        "Thaba Chweu (170)",
        "Thembisile Hani (171)",
        "Umjindi (172)",
        "Victor Khanye (173)"
      ]
    },
    {
      province: "Western Cape (06)",
      constituencies: [
        "City of Cape Town (174)",
        "Cape Winelands (175)",
        "Central Karoo (176)",
        "Eden (177)",
        "Overberg (178)",
        "West Coast (179)",
        "Beaufort West (180)",
        "Bergrivier (181)",
        "Bitou (182)",
        "Breede Valley (183)",
        "Cape Agulhas (184)",
        "Cederberg (185)",
        "Drakenstein (186)",
        "George (187)",
        "Hessequa (188)",
        "Kannaland (189)",
        "Knysna (190)",
        "Laingsburg (191)",
        "Langeberg (192)",
        "Matzikama (193)",
        "Mossel Bay (194)",
        "Oudtshoorn (195)",
        "Overstrand (196)",
        "Prince Albert (197)",
        "Saldanha Bay (198)",
        "Stellenbosch (199)",
        "Swartland (200)",
        "Swellendam (201)",
        "Theewaterskloof (202)",
        "Witzenberg (203)"
      ]
    },
    {
      province: "North West (07)",
      constituencies: [
        "Bojanala Platinum (204)",
        "Dr Kenneth Kaunda (205)",
        "Dr Ruth Segomotsi (206)",
        "Ngaka Modiri Molema (207)",
        "City of Matlosana (208)",
        "Ditsobotla (209)",
        "Greater Taung (210)",
        "Kagisano-Molopo (211)",
        "Kgetlengrivier (212)",
        "Lekwa-Teemane (213)",
        "Madibeng (214)",
        "Mahikeng (215)",
        "Mamusa (216)",
        "Maquassi Hills (217)",
        "Moretele (218)",
        "Moses Kotane (219)",
        "Naledi (220)",
        "Ramotshere Moiloa (221)",
        "Ratlou (222)",
        "Rustenburg (223)",
        "Tlokwe (224)",
        "Tswaing (225)",
        "Ventersdorp (226)"
      ]
    },
    {
      province: "Northern Cape (08)",
      constituencies: [
        "Frances Baard (227)",
        "John Taolo Gaetsewe (228)",
        "Namakwa (229)",
        "Pixley ka Seme (230)",
        "Siyanda (231)",
        "Dikgatlong (232)",
        "Emthanjeni (233)",
        "Ga-Segonyana (234)",
        "Gamagara (235)",
        "Hantam (236)",
        "Joe Morolong (237)",
        "Kai !Garib (238)",
        "Kamiesberg (239)",
        "Kareeberg (240)",
        "Karoo Hoogland (241)",
        "Kgatelopele (242)",
        "Khâi-Ma (243)",
        "//Khara Hais (244)",
        "!Kheis (245)",
        "Magareng (246)",
        "Mier (247)",
        "Nama Khoi (248)",
        "Phokwane (249)",
        "Renosterberg (250)",
        "Richtersveld (251)",
        "Siyancuma (252)",
        "Siyathemba (253)",
        "Sol Plaatje (254)",
        "Thembelihle (255)",
        "Tsantsabane (256)",
        "Ubuntu (257)",
        "Umsobomvu (258)"
      ]
    },
    {
      province: "Free State (09)",
      constituencies: [
        "Mangaung (259)",
        "Fezile Dabi (260)",
        "Lejweleputswa (261)",
        "Thabo Mofutsanyana (263)",
        "Xhariep (264)",
        "Dihlabeng (265)",
        "Kopanong (266)",
        "Letsemeng (267)",
        "Mafube (268)",
        "Maluti-a-Phofung (269)",
        "Mantsopa (271)",
        "Masilonyana (272)",
        "Matjhabeng (273)",
        "Metsimaholo (274)",
        "Mohokare (275)",
        "Moqhaka (276)",
        "Nala (277)",
        "Naledi (278)",
        "Ngwathe (279)",
        "Nketoana (280)",
        "Phumelela (281)",
        "Setsoto (282)",
        "Tokologo (283)",
        "Tswelopele (284)"
      ]
    }
  ];
  const cameroonRegions = [
    {
      province: "Adamawa (01)",
      constituencies: [
        "Djérem (001)",
        "Faro-et-Déo (002)",
        "Mayo-Banyo (003)",
        "Mbéré (004)",
        "Vina (005)"
      ]
    },
    {
      province: "Centre (02)",
      constituencies: [
        "Haute-Sanaga (006)",
        "Lekié (007)",
        "Mbam-et-Inoubou (008)",
        "Mbam-et-Kim (009)",
        "Méfou-et-Afamba (010)",
        "Méfou-et-Akono (011)",
        "Mfoundi (includes Yaoundé) (012)",
        "Nyong-et-Kéllé (013)",
        "Nyong-et-Mfoumou (014)",
        "Nyong-et-So'o (015)"
      ]
    },
    {
      province: "East (03)",
      constituencies: [
        "Boumba-et-Ngoko (016)",
        "Haut-Nyong (017)",
        "Kadey (018)",
        "Lom-et-Djérem (019)"
      ]
    },
    {
      province: "Far North (04)",
      constituencies: [
        "Diamaré (020)",
        "Logone-et-Chari (021)",
        "Mayo-Danay (022)",
        "Mayo-Kani (023)",
        "Mayo-Sava (024)",
        "Mayo-Tsanaga (025)"
      ]
    },
    {
      province: "Littoral (05)",
      constituencies: [
        "Moungo (026)",
        "Nkam (027)",
        "Sanaga-Maritime (028)",
        "Wouri (includes Douala) (029)"
      ]
    },
    {
      province: "North (05)",
      constituencies: [
        "Bénoué (030)",
        "Faro (031)",
        "Mayo-Louti (032)",
        "Mayo-Rey (033)"
      ]
    },
    {
      province: "North-West (06)",
      constituencies: [
        "Boyo (034)",
        "Bui (035)",
        "Donga-Mantung (036)",
        "Menchum (037)",
        "Mezam (038)",
        "Momo (039)",
        "Ngo-Ketunjia (040)"
      ]
    },
    {
      province: "West (07)",
      constituencies: [
        "Bamboutos (041)",
        "Haut-Nkam (042)",
        "Hauts-Plateaux (043)",
        "Koung-Khi (044)",
        "Ménoua (045)",
        "Mifi (046)",
        "Ndé (047)",
        "Noun (048)"
      ]
    },
    {
      province: "South (08)",
      constituencies: [
        "Dja-et-Lobo (049)",
        "Mvila (050)",
        "Océan (051)",
        "Vallée-du-Ntem (052)"
      ]
    },
    {
      province: "South-West (09)",
      constituencies: [
        "Fako (053)",
        "Kupe-Muanenguba (054)",
        "Lebialem (055)",
        "Manyu (056)",
        "Meme (057)",
        "Ndian (058)"
      ]
    }
  ];


  const kenyaProvinces = [
    {
      name: "Mombasa (01)",
      constituencies: [
        "Likoni (001)", "Nyali (002)", "Kisauni (003)",
        "Changamwe (004)", "Jomvu (005)", "Mvita (006)"
      ]
    },
    {
      name: "Kwale (02)",
      constituencies: [
        "Matuga (007)", "Kinango (008)", "LungaLunga (009)",
        "Msambweni (010)"
      ]
    },
    {
      name: "Kilifi (03)",
      constituencies: [
        "Ganze (011)", "Rabai (012)", "Malindi (013)",
        "Kaloleni (014)", "Magarini (015)", "Kilifi North (016)",
        "Kilifi South (017)"
      ]
    },
    {
      name: "Tana River (04)",
      constituencies: ["Galole (018)", "Garsen (019)", "Bura (020)"]
    },
    {
      name: "Lamu (05)",
      constituencies: ["Lamu East (021)", "Lamu West (022)"]
    },
    {
      name: "Taita Taveta (06)",
      constituencies: [
        "Voi (023)", "Wundanyi (024)", "Taveta (025)",
        "Mwatate (026)"
      ]
    },
    {
      name: "Garissa (07)",
      constituencies: [
        "Garissa Township (027)", "Lagdera (028)", "Fafi (029)",
        "Dadaab (030)", "Ijara (031)", "Balambala (032)"
      ]
    },
    {
      name: "Wajir (08)",
      constituencies: [
        "Wajir East (033)", "Wajir North (034)", "Wajir South (035)",
        "Wajir West (036)", "Eldas (037)", "Tarbaj (038)"
      ]
    },
    {
      name: "Mandera (09)",
      constituencies: [
        "Mandera East (039)", "Lafey (040)", "Mandera West (041)",
        "Mandera Central (042)", "Mandera North (043)", "Banisa (044)"
      ]
    },
    {
      name: "Marsabit (10)",
      constituencies: [
        "Saku (045)", "Laisamis (046)", "Moyale (047)",
        "North Horr (048)"
      ]
    },
    {
      name: "Isiolo (11)",
      constituencies: ["Isiolo South (049)", "Isiolo North (050)"]
    },
    {
      name: "Meru (12)",
      constituencies: [
        "Imenti North (051)", "Buuri (052)", "Imenti Central (053)",
        "Imenti South (054)", "Igembe North (055)", "Igembe Central (056)",
        "Igembe South (057)", "Tigania East (058)", "Tigania West (059)"
      ]
    },
    {
      name: "Tharaka-Nithi (13)",
      constituencies: ["Maara (060)", "Chuka (061)", "Tharaka (062)"]
    },
    {
      name: "Embu (14)",
      constituencies: [
        "Manyatta (063)", "Runyenjes (064)", "Mbeere North (065)",
        "Mbeere South (066)"
      ]
    },
    {
      name: "Kitui (15)",
      constituencies: [
        "Kitui Central (067)", "Kitui West (068)", "Kitui East (069)",
        "Kitui South (070)", "Mwingi West (071)", "Mwingi East (072)",
        "Mwingi Central (073)", "Mwingi North (074)", "Kitui Rural (075)"
      ]
    },
    {
      name: "Machakos (16)",
      constituencies: [
        "Machakos (076)", "Mavoko (077)", "Kangundo (078)",
        "Matungulu (079)", "Kathiani (080)", "Mwala (081)",
        "Masinga (082)", "Yatta (083)"
      ]
    },
    {
      name: "Makueni (17)",
      constituencies: [
        "Kibwezi East (084)", "Kibwezi West (085)", "Mbooni (086)",
        "Kaiti (087)", "Kilome (088)", "Makueni (089)"
      ]
    },
    {
      name: "Nyandarua (18)",
      constituencies: [
        "Ol Kalou (090)", "Ol Joro Orok (091)", "Nyandarua South (092)",
        "Kinangop (093)", "Kipipiri (094)", "Ndaragua (095)"
      ]
    },
    {
      name: "Nyeri (19)",
      constituencies: [
        "Kieni (096)", "Nyeri Town (097)", "Othaya (098)",
        "Mukurweini (099)", "Mathira (100)", "Tetu (101)"
      ]
    },
    {
      name: "Kirinyaga (20)",
      constituencies: [
        "Ndia (102)", "Kirinyaga Central (103)", "Mwea (104)",
        "Gichugu (105)"
      ]
    },
    {
      name: "Murang’a (21)",
      constituencies: [
        "Kiharu (106)", "Kigumo (107)", "Kandara (108)",
        "Kangema (109)", "Mathioya (110)", "Gatanga (111)",
        "Maragwa (112)"
      ]
    },
    {
      name: "Kiambu (22)",
      constituencies: [
        "Githunguri (113)", "Ruiru (114)", "Juja (115)",
        "Limuru (116)", "Lari (117)", "Kiambaa (118)",
        "Kiambu (119)", "Kikuyu (120)", "Kabete (121)",
        "Gatundu South (122)", "Gatundu North (123)",
        "Thika Town (124)"
      ]
    },
    {
      name: "Turkana (23)",
      constituencies: [
        "Turkana Central (125)", "Turkana West (126)",
        "Turkana South (127)", "Turkana East (128)",
        "Turkana North (129)", "Loima (130)"
      ]
    },
    {
      name: "West Pokot (24)",
      constituencies: [
        "Sigor (131)", "Kacheliba (132)", "Pokot South (133)",
        "Kapenguria (134)"
      ]
    },
    {
      name: "Samburu (25)",
      constituencies: [
        "Samburu West (135)", "Samburu East (136)",
        "Samburu North (137)"
      ]
    },
    {
      name: "Trans Nzoia (26)",
      constituencies: [
        "Saboti (138)", "Kiminini (139)", "Kwanza (140)",
        "Endebess (141)", "Cherangany (142)"
      ]
    },
    {
      name: "Uasin Gishu (27)",
      constituencies: [
        "Turbo (143)", "Soy (144)", "Ainabkoi (145)",
        "Moiben (146)", "Kesses (147)", "Kapseret (148)"
      ]
    },
    {
      name: "Elgeyo-Marakwet (28)",
      constituencies: [
        "Keiyo North (149)", "Keiyo South (150)",
        "Marakwet West (151)", "Marakwet East (152)"
      ]
    },
    {
      name: "Nandi (29)",
      constituencies: [
        "Chesumei (153)", "Emgwen (154)", "Tinderet (155)",
        "Nandi Hills (156)", "Aldai (157)", "Mosop (158)"
      ]
    },
    {
      name: "Baringo (30)",
      constituencies: [
        "Baringo South (159)", "Baringo Central (160)",
        "Tiaty (161)", "Baringo North (162)",
        "Eldama Ravine (163)", "Mogotio (164)"
      ]
    },
    {
      name: "Laikipia (31)",
      constituencies: [
        "Laikipia North (165)", "Laikipia West (166)",
        "Laikipia East (167)"
      ]
    },
    {
      name: "Nakuru (32)",
      constituencies: [
        "Naivasha (168)", "Gilgil (169)", "Kuresoi South (170)",
        "Kuresoi North (171)", "Molo (172)", "Subukia (173)",
        "Bahati (174)", "Njoro (175)", "Nakuru East (176)",
        "Nakuru West (177)", "Rongai (178)"
      ]
    },
    {
      name: "Narok (33)",
      constituencies: [
        "Narok North (179)", "Narok East (180)",
        "Narok South (181)", "Narok West (182)",
        "Kilgoris (183)", "Emurua Dikirr (184)"
      ]
    },
    {
      name: "Kajiado (34)",
      constituencies: [
        "Kajiado Central (185)", "Kajiado East (186)",
        "Kajiado North (187)", "Kajiado West (188)",
        "Kajiado South (189)"
      ]
    },
    {
      name: "Kericho (35)",
      constituencies: [
        "Ainamoi (190)", "Soin Sigowet (191)",
        "Kipkelion West (192)", "Belgut (193)",
        "Buret (194)", "Kipkelion East (195)"
      ]
    },
    {
      name: "Bomet (36)",
      constituencies: [
        "Bomet Central (196)", "Bomet East (197)",
        "Konoin (198)", "Chepalungu (199)", "Sotik (200)"
      ]
    },
    {
      name: "Kakamega (37)",
      constituencies: [
        "Khwisero (201)", "Kakamega South (202)",
        "Lurambi (203)", "Shinyalu (204)", "Butere (205)",
        "Mumias West (206)", "Mumias East (207)", "Malava (208)",
        "Lugari (209)", "Likuyani (210)", "Matungu (211)",
        "Navakholo (212)"
      ]
    },
    {
      name: "Vihiga (38)",
      constituencies: [
        "Emuhaya (213)", "Luanda (214)", "Vihiga (215)",
        "Sabatia (216)", "Hamisi (217)"
      ]
    },
    {
      name: "Bungoma (39)",
      constituencies: [
        "Kanduyi (218)", "Bumula (219)", "Kimilili (220)",
        "Sirisia (221)", "Tongaren (222)", "Kabuchai (223)",
        "Mt Elgon (224)", "Webuye East (225)", "Webuye West (226)"
      ]
    },
    {
      name: "Busia (40)",
      constituencies: [
        "Busia (227)", "Nambale (228)", "Budalangi (229)",
        "Funyula (230)", "Teso North (231)", "Teso South (232)",
        "Butula (233)"
      ]
    },
    {
      name: "Siaya (41)",
      constituencies: [
        "Gem (234)", "Alego Usonga (235)", "Bondo (236)",
        "Rarieda (237)", "Ugenya (238)", "Ugunja (239)"
      ]
    },
    {
      name: "Kisumu (42)",
      constituencies: [
        "Kisumu West (240)", "Seme (241)", "Kisumu East (242)",
        "Kisumu Central (243)", "Nyando (244)", "Nyakach (245)",
        "Muhoroni (246)", "Ruiru (247)"
      ]
    },
    {
      name: "Homa Bay (43)",
      constituencies: [
        "Homa Bay (248)", "Rangwe (249)", "Ndhiwa (250)",
        "Suba (251)", "Mbita (252)", "Kasipul Kabondo (253)",
        "Kasipul (254)", "Rachuonyo (255)"
      ]
    },
    {
      name: "Migori (44)",
      constituencies: [
        "Rongo (256)", "Uriri (257)", "Kuria West (258)",
        "Kuria East (259)", "Suna East (260)", "Suna West (261)",
        "Nyatike (262)", "Awendo (263)"
      ]
    },
    {
      name: "Kisii (45)",
      constituencies: [
        "Kitutu Chache South (264)", "Nyaribari Chache (265)",
        "Kitutu Chache North (266)", "Nyaribari Masaba (267)",
        "Bobasi (268)", "Bomachoge Borabu (269)",
        "Bomachoge Chache (270)", "Bonchari (271)",
        "South Mugirango (272)", "Bobasi (273)"
      ]
    },
    {
      name: "Nyamira (46)",
      constituencies: [
        "West Mugirango (274)", "North Mugirango (275)",
        "Borabu (276)", "Kitutu Masaba (277)"
      ]
    },
    {
      name: "Nairobi City (47)",
      constituencies: [
        "Westlands (278)", "Dagoretti North (279)",
        "Langata (280)", "Kibra (281)", "Dagoretti South (282)",
        "Dagoretti North (283)", "Starehe (285)", "Mathare (286)",
        "Roysambu (287)", "Ruaraka (288)", "Makadara (289)",
        "Embakasi Central (290)", "Embakasi North (291)",
        "Embakasi East (292)", "Embakasi West (293)",
        "Embakasi South (294)", "Kamukunji (295)", "Kasarani (296)"
      ]
    }
  ];
  const namibiaProvinces = [
    {
      province: "Kunene (01)",
      constituencies: [
        "Epupa (040)",
        "Kamanjab (041)",
        "Khorixas (042)",
        "Opuwo Rural (043)",
        "Opuwo Urban (044)",
        "Outjo (045)",
        "Sesfontein (046)"
      ]
    },
    {
      province: "Omusati (02)",
      constituencies: [
        "Anamulenge (066)",
        "Elim (067)",
        "Etayi (068)",
        "Ogongo (069)",
        "Okahao (070)",
        "Okalongo (071)",
        "Onesi (072)",
        "Oshikuku (073)",
        "Otamanzi (074)",
        "Outapi (075)",
        "Ruacana (076)",
        "Tsandi (077)"
      ]
    },
    {
      province: "Oshana (03)",
      constituencies: [
        "Okaku (078)",
        "Okatana (079)",
        "Okatyali (080)",
        "Ompundja (081)",
        "Ondangwa Rural (082)",
        "Ondangwa Urban (083)",
        "Ongwediva (084)",
        "Oshakati East (085)",
        "Oshakati West (086)",
        "Uukwiyu (087)",
        "Uuvudhiya (088)"
      ]
    },
    {
      province: "Ohangwena (04)",
      constituencies: [
        "Eenhana (047)",
        "Endola (048)",
        "Engela (049)",
        "Epembe (050)",
        "Ohangwena (051)",
        "Okongo (052)",
        "Omulonga (053)",
        "Omundaungilo (054)",
        "Ondobe (055)",
        "Ongenga (056)",
        "Oshikango (057)",
        "Oshikunde (058)"
      ]
    },
    {
      province: "Oshikoto (05)",
      constituencies: [
        "Eengodi (089)",
        "Guinas (090)",
        "Nehale lyaMpingana (091)",
        "Okankolo (092)",
        "Olukonda (093)",
        "Omuntele (094)",
        "Omuthiyagwiipundi (095)",
        "Onayena (096)",
        "Oniipa (097)",
        "Onyaanya (098)",
        "Tsumeb (099)"
      ]
    },
    {
      province: "Kavango East (06)",
      constituencies: [
        "Mashare (016)",
        "Mukwe (017)",
        "Ndiyona (018)",
        "Ndonga Linena (019)",
        "Rundu Rural (020)",
        "Rundu Urban (021)"
      ]
    },
    {
      province: "Zambezi (07)",
      constituencies: [
        "Judea Lyaboloma (107)",
        "Kabbe North (108)",
        "Kabbe South (109)",
        "Katima Mulilo Rural (110)",
        "Katima Mulilo Urban (111)",
        "Kongola (112)",
        "Linyanti (113)",
        "Sibbinda (114)"
      ]
    },
    {
      province: "Erongo (08)",
      constituencies: [
        "Arandis (001)",
        "Dâures (002)",
        "Karibib (003)",
        "Omaruru (004)",
        "Swakopmund (005)",
        "Walvis Bay Rural (006)",
        "Walvis Bay Urban (007)"
      ]
    },
    {
      province: "Otjozondjupa (09)",
      constituencies: [
        "Grootfontein (100)",
        "Okahandja (101)",
        "Okakarara (102)",
        "Omatako (103)",
        "Otavi (104)",
        "Otjiwarongo (105)",
        "Tsumkwe (106)"
      ]
    },
    {
      province: "Omaheke (10)",
      constituencies: [
        "Aminuis (059)",
        "Epukiro (060)",
        "Gobabis (061)",
        "Kalahari (062)",
        "Otjinene (063)",
        "Otjombinde (064)",
        "Okorukambe (065)"
      ]
    },
    {
      province: "Khomas (11)",
      constituencies: [
        "John Pandeni (030)",
        "Katutura Central (031)",
        "Katutura East (032)",
        "Khomasdal (033)",
        "Moses ǁGaroëb (034)",
        "Samora Machel (035)",
        "Tobias Hainyeko (036)",
        "Windhoek East (037)",
        "Windhoek Rural (038)",
        "Windhoek West (039)"
      ]
    },
    {
      province: "Hardap (12)",
      constituencies: [
        "Aranos (008)",
        "Daweb (009)",
        "Gibeon (010)",
        "Mariental Rural (011)",
        "Mariental Urban (012)",
        "Rehoboth Rural (013)",
        "Rehoboth Urban East (014)",
        "Rehoboth Urban West (015)"
      ]
    },
    {
      province: "Karas (13)",
      constituencies: [
        "Berseba (115)",
        "Karasburg East (116)",
        "Karasburg West (117)",
        "Keetmanshoop Rural (118)",
        "Keetmanshoop Urban (119)",
        "ǃNamiǂNûs (120)",
        "Oranjemund (121)"
      ]
    },
    {
      province: "Kavango West (14)",
      constituencies: [
        "Kapako (022)",
        "Mankumpi (023)",
        "Mpungu (024)",
        "Musese (025)",
        "Ncamagoro (026)",
        "Ncuncuni (027)",
        "Nkurenkuru (028)",
        "Tondoro (029)"
      ]
    }
  ];
  const constituencies = [
    // Namibia
    "Arandis (001)", "Dâures (002)", "Karibib (003)", "Omaruru (004)", "Swakopmund (005)", "Walvis Bay Rural (006)", "Walvis Bay Urban (007)",
    "Aranos (008)", "Daweb (009)", "Gibeon (010)", "Mariental Rural (011)", "Mariental Urban (012)", "Rehoboth Rural (013)", "Rehoboth Urban East (014)",
    "Rehoboth Urban West (015)", "Mashare (016)", "Mukwe (017)", "Ndiyona (018)", "Ndonga Linena (019)", "Rundu Rural (020)", "Rundu Urban (021)",
    "Kapako (022)", "Mankumpi (023)", "Mpungu (024)", "Musese (025)", "Ncamagoro (026)", "Ncuncuni (027)", "Nkurenkuru (028)", "Tondoro (029)",
    "John Pandeni (030)", "Katutura Central (031)", "Katutura East (032)", "Khomasdal (033)", "Moses ǁGaroëb (034)", "Samora Machel (035)", "Tobias Hainyeko (036)",
    "Windhoek East (037)", "Windhoek Rural (038)", "Windhoek West (039)", "Epupa (040)", "Kamanjab (041)", "Khorixas (042)", "Opuwo Rural (043)", "Opuwo Urban (044)",
    "Outjo (045)", "Sesfontein (046)", "Eenhana (047)", "Endola (048)", "Engela (049)", "Epembe (050)", "Ohangwena (051)", "Okongo (052)", "Omulonga (053)",
    "Omundaungilo (054)", "Ondobe (055)", "Ongenga (056)", "Oshikango (057)", "Oshikunde (058)", "Aminuis (059)", "Epukiro (060)", "Gobabis (061)", "Kalahari (062)",
    "Otjinene (063)", "Otjombinde (064)", "Okorukambe (065)", "Anamulenge (066)", "Elim (067)", "Etayi (068)", "Ogongo (069)", "Okahao (070)", "Okalongo (071)",
    "Onesi (072)", "Oshikuku (073)", "Otamanzi (074)", "Outapi (075)", "Ruacana (076)", "Tsandi (077)", "Okaku (078)", "Okatana (079)", "Okatyali (080)",
    "Ompundja (081)", "Ondangwa Rural (082)", "Ondangwa Urban (083)", "Ongwediva (084)", "Oshakati East (085)", "Oshakati West (086)", "Uukwiyu (087)",
    "Uuvudhiya (088)", "Eengodi (089)", "Guinas (090)", "Nehale lyaMpingana (091)", "Okankolo (092)", "Olukonda (093)", "Omuntele (094)", "Omuthiyagwiipundi (095)",
    "Onayena (096)", "Oniipa (097)", "Onyaanya (098)", "Tsumeb (099)", "Grootfontein (100)", "Okahandja (101)", "Okakarara (102)", "Omatako (103)", "Otavi (104)",
    "Otjiwarongo (105)", "Tsumkwe (106)", "Judea Lyaboloma (107)", "Kabbe North (108)", "Kabbe South (109)", "Katima Mulilo Rural (110)", "Katima Mulilo Urban (111)",
    "Kongola (112)", "Linyanti (113)", "Sibbinda (114)", "Berseba (115)", "Karasburg East (116)", "Karasburg West (117)", "Keetmanshoop Rural (118)",
    "Keetmanshoop Urban (119)", "ǃNamiǂNûs (120)", "Oranjemund (121)",

    // Kenya
    "Likoni (001)", "Nyali (002)", "Kisauni (003)", "Changamwe (004)", "Jomvu (005)", "Mvita (006)", "Matuga (007)", "Kinango (008)", "LungaLunga (009)", "Msambweni (010)",
    "Ganze (011)", "Rabai (012)", "Malindi (013)", "Kaloleni (014)", "Magarini (015)", "Kilifi north (016)", "Kilifi south (017)", "Galole (018)", "Garsen (019)", "Bura (020)",
    "Lamu East (021)", "Lamu West (022)", "Voi (023)", "Wundanyi (024)", "Taveta (025)", "Mwatate (026)", "Garissa township (027)", "Lagdera (028)", "Fafi (029)",
    "Dadaab (030)", "Ijara (031)", "Balambala (032)", "Wajir East (033)", "Wajir North (034)", "Wajir South (035)", "Wajir West (036)", "Eldas (037)", "Tarbaj (038)",
    "Mandera East (039)", "Lafey (040)", "Mandera West (041)", "Mandera Central (042)", "Mandera North (043)", "Banisa (044)", "Saku (045)", "Laisamis (046)",
    "Moyale (047)", "North Horr (048)", "Isiolo South (049)", "Isiolo North (050)", "Imenti North (051)", "Buuri (052)", "Imenti central (053)", "Imenti south (054)",
    "Igembe north (055)", "Igembe central (056)", "Igembe South (057)", "Tigania east (058)", "Tigania West (059)", "Maara (060)", "Chuka (061)", "Tharaka (062)",
    "Manyatta (063)", "Runyenjes constituenc (064)", "Mbeere North (065)", "Mbeere south (066)", "Kitui Central (067)", "Kitui West (068)", "Kitui east (069)",
    "Kitui south (070)", "Mwingi west (071)", "Mwingi east (072)", "Mwingi central (073)", "Mwingi north (074)", "Kitui rural (075)", "Machakos (076)", "Mavoko (077)",
    "Kangundo (078)", "Matungulu (079)", "Kathiani (080)", "Mwala (081)", "Masinga (082)", "Yatta (083)", "Kibwezi east (084)", "Kibwezi west (085)", "Mbooni (086)",
    "Kaiti (087)", "Kilome (088)", "Makueni (089)", "Ol Kalou (090)", "Ol Joro Orok (091)", "Nyandarua south (092)", "Kinangop (093)", "Kipipiri (094)", "Ndaragua (095)",
    "Kieni (096)", "Nyeri town (097)", "Othaya (098)", "Mukurweini (099)", "Mathira (100)", "Tetu (101)", "Ndia (102)", "Kirinyaga central (103)", "Mwea (104)",
    "Gichugu (105)", "Kiharu (106)", "Kigumo (107)", "Kandara (108)", "Kangema (109)", "Mathioya (110)", "Gatanga (111)", "Maragwa (112)", "Githunguri (113)",
    "Ruiru (114)", "Juja (115)", "Limuru (116)", "Lari (117)", "Kiambaa (118)", "Kiambu (119)", "Kikuyu (120)", "Kabete (121)", "Gatundu South (122)", "Gatundu North (123)",
    "Thika town (124)", "Turkana central (125)", "Turkana west (126)", "Turkana south (127)", "Turkana east (128)", "Turkana north (129)", "Loima (130)", "Sigor (131)",
    "Kacheliba (132)", "Pokot South (133)", "Kapenguria (134)", "Samburu west (135)", "Samburu East (136)", "Samburu North (137)", "Saboti (138)", "Kiminini (139)",
    "Kwanza (140)", "Endebess (141)", "Cherangani (142)", "Turbo (143)", "Soy (144)", "Ainabkoi (145)", "Moiben (146)", "Kesses (147)", "Kapseret (148)", "Keiro North (149)",
    "Keiyo South (150)", "Marakwet West (151)", "Marakwet East (152)", "Chesumei (153)", "Emgwen (154)", "Tinderety (155)", "Nandi hills (156)", "Aldai (157)", "Mosop (158)",
    "Baringo south (159)", "Baringo central (160)", "Tiaty (161)", "Baringo north (162)", "Eldama Ravine (163)", "Mogotio (164)", "Laikipia North (165)", "Laikipia West (166)",
    "Laikipia East (167)", "Naivasha (168)", "Gilgil (169)", "Kuresoi south (170)", "Kuresoi North (171)", "Molo (172)", "Subukia (173)", "Bahati (174)", "Njoro (175)",
    "Nakuru East (176)", "Nakuru west (177)", "Rongai (178)", "Narok North (179)", "Narok East (180)", "Narok south (181)", "Narok west (182)", "Kilgoris (183)",
    "Emurua Dikirr (184)", "Kajiado Central (185)", "Kajiado east (186)", "Kajiado North (187)", "Kajiado west (188)", "Kajiado south (189)", "Ainamoi (190)",
    "Soin Sigowet (191)", "Kipkelion west (192)", "Belgut (193)", "Buret (194)", "Kipkelion (195)", "Bomet central (196)", "Bomet East (197)", "Konoin (198)",
    "Chepalungu (199)", "Sotik (200)", "Khwisero (201)", "Kakamega south (202)", "Lurambi (203)", "Shinyalu (204)", "Butere (205)", "Mumias west (206)",
    "Mumias east (207)", "Malava (208)", "Lugari (209)", "Likuyani (210)", "Matungu (211)", "Navakholo (212)", "Emuhaya (213)", "Luanda (214)", "Vihiga (215)",
    "Sabatia (216)", "Hamisi (217)", "Kanduyi (218)", "Bumula (219)", "Kimilili (220)", "Sirisia (221)", "Tongeren (222)", "Kabuchhai (223)", "Mt Elgon (224)",
    "Webuye east (225)", "Webuye west (226)", "Busia (227)", "Nambale (228)", "Bundalangi (229)", "Funyula (230)", "Teso north (231)", "Teso south (232)", "Butula (233)",
    "Gem (234)", "Alego Usonga (235)", "Bondo (236)", "Rarieda (237)", "Ugenya (238)", "Ugunja (239)", "Kisumu west (240)", "Seme (241)", "Kisumu east (242)",
    "Kisumu central (243)", "Nyando (244)", "Nyakach (245)", "Muhoroni (246)", "Ruiru (247)", "Homa bay (248)", "Rangwe (249)", "Ndhiwa (250)", "Suba (251)",
    "Mbita (252)", "Kasipul kabondo (253)", "Kasipul (254)", "Rachuonyo (255)", "Rongo (256)", "Uriri (257)", "Kuria West (258)", "Kuria East (259)", "Suna East (260)",
    "Suna West (261)", "Nyatike (262)", "Awendo (263)", "Kitutu chache south (264)", "Nyaribari chache (265)", "Kitutu chache north (266)", "Nyaribari masaba (267)",
    "Bobasi (268)", "Bomachoge borabu (269)", "Bomachoge chache (270)", "Bonchari (271)", "South mugirango (272)", "Bobasi (273)", "West mugirango (274)",
    "North mugirango (275)", "Borabu (276)", "Kitutu Masaba (277)", "Westlands (278)", "Dagoretti North (279)", "Langata (280)", "Kibra (281)", "Dagoretti north (282)",
    "Dagoretti south (283)", "Westlands (284)", "Starehe (285)", "Mathare (286)", "Roysambu (287)", "Ruaraka (288)", "Makadara (289)", "Embakasi central (290)",
    "Embakasi north (291)", "Embakasi east (292)", "Embakasi west (293)", "Embakasi south (294)", "Kamukunji (295)", "Kasarani (296)",

    // South Africa
    "City of Johannesburg (001)", "City of Tshwane (002)", "Ekurhuleni (003)", "Sedibeng (004)", "West Rand (005)", "Emfuleni (006)", "Lesedi (007)", "Merafong City (008)",
    "Midvaal (009)", "Mogale City (010)", "Randfontein (011)", "Westonaria (012)", "Buffalo City Metropolitan (013)", "Nelson Mandela Bay (014)",
    "Alfred Nzo District (015)", "Amathole District (016)", "Buffalo City Metropolitan (017)", "Cacadu District (018)", "Chris Hani District (019)",
    "Joe Gqabi (020)", "Nelson Mandela Bay (021)", "OR Tambo District (022)", "Amahlathi (023)", "Baviaans (024)", "Blue Crane Route (025)", "Buffalo City (026)",
    "Camdeboo (027)", "Elundini (028)", "Emalahleni (029)", "Engcobo (030)", "Gariep (031)", "Great Kei (032)", "Ikwezi (033)", "Ingquza Hill (034)",
    "Inkwanca (035)", "Intsika Yethu (036)", "Inxuba Yethemba (037)", "King Sabata Dalindyebo (038)", "Kou-Kamma (039)", "Kouga (040)", "Lukhanji (041)",
    "Makana (042)", "Maletswai (043)", "Matatiele (044)", "Mbhashe (045)", "Mbizana (046)", "Mhlontlo (047)", "Mnquma Local (048)", "Ndlambe Local (049)",
    "Ngqushwa (050)", "Nkonkobe (051)", "Ntabankulu (052)", "Nxuba Local (053)", "Nyandeni (054)", "Port St Johns (055)", "Sakhisizwe (056)", "Senqu Local (057)",
    "Sundays River Valley (058)", "Tsolwana Local (059)", "Umzimvubu (060)", "Capricorn (061)", "Mopani (062)", "Sekhukhune (063)", "Vhembe (064)",
    "Waterberg (065)", "Aganang (066)", "Ba-Phalaborwa (067)", "Bela-Bela (068)", "Blouberg (069)", "Elias Motsoaledi (070)", "Ephraim Mogale (071)",
    "Fetakgomo (072)", "Greater Giyani (073)", "Greater Letaba (074)", "Greater Tubatse (075)", "Greater Tzaneen (076)", "Lepelle-Nkumpi (077)", "Lephalale (078)",
    "Makhado (079)", "Makhuduthamaga (080)", "Maruleng (081)", "Modimolle (082)", "Mogalakwena (083)", "Molemole (084)", "Mookgophong (085)", "Musina (086)",
    "Mutale (087)", "Polokwane (088)", "Thabazimbi (089)", "Thulamela (090)", "eThekwini (091)", "Amajuba (092)", "eThekwini (093)", "iLembe (094)", "Sisonke (095)",
    "Ugu (096)", "uMgungundlovu (097)", "uMkhanyakude (098)", "uMzinyathi (099)", "uThukela (100)", "uThungulu (101)", "Zululand (102)", "Abaqulusi (103)",
    "Dannhauser (104)", "eDumbe (105)", "eMadlangeni (106)", "Emnambithi/Ladysmith (107)", "Endumeni Local (108)", "Ezingoleni (109)", "Greater Kokstad (110)",
    "Hibiscus Coast (111)", "Hlabisa (112)", "Imbabazane (113)", "Impendle (114)", "Indaka (115)", "Ingwe (116)", "Jozini (117)", "KwaDukuza (118)", "KwaSani (119)",
    "Mandeni (120)", "Maphumulo (121)", "Mbonambi (122)", "Mkhambathini (123)", "Mpofana (124)", "Msinga (125)", "Msunduzi (126)", "Mthonjaneni (127)",
    "Mtubatuba (128)", "Ndwedwe (129)", "Newcastle (130)", "Nkandla (131)", "Nongoma (132)", "Nquthu (133)", "Ntambanana (134)", "Okhahlamba (135)", "Richmond (136)",
    "The Big Five False Bay (137)", "Ubuhlebezwe (138)", "Ulundi (139)", "Umdoni (140)", "uMhlabuyalingana (141)", "uMhlathuze (142)", "uMlalazi (143)", "uMngeni (144)",
    "uMshwathi (145)", "Umtshezi (146)", "uMuziwabantu (147)", "Umvoti (148)", "Umzimkhulu (149)", "Umzumbe (150)", "uPhongolo (151)", "Vulamehlo (152)",
    "Ehlanzeni (153)", "Gert Sibande (154)", "Nkangala (155)", "Albert Luthuli (156)", "Bushbuckridge (157)", "Dipaleseng (158)", "Dr JS Moroka (159)", "Emakhazeni (160)",
    "Emalahleni (161)", "Govan Mbeki (162)", "Lekwa (163)", "Mbombela (164)", "Mkhondo (165)", "Msukaligwa (166)", "Nkomazi (167)", "Pixley Ka Seme (168)",
    "Steve Tshwete (169)", "Thaba Chweu (170)", "Thembisile Hani (171)", "Umjindi (172)", "Victor Khanye (173)", "City of Cape Town (174)", "Cape Winelands (175)",
    "Central Karoo (176)", "Eden (177)", "Overberg (178)", "West Coast (179)", "Beaufort West (180)", "Bergrivier (181)", "Bitou (182)", "Breede Valley (183)",
    "Cape Agulhas (184)", "Cederberg (185)", "Drakenstein (186)", "George (187)", "Hessequa (188)", "Kannaland (189)", "Knysna (190)", "Laingsburg (191)",
    "Langeberg (192)", "Matzikama (193)", "Mossel Bay (194)", "Oudtshoorn (195)", "Overstrand (196)", "Prince Albert (197)", "Saldanha Bay (198)", "Stellenbosch (199)",
    "Swartland (200)", "Swellendam (201)", "Theewaterskloof (202)", "Witzenberg (203)", "Bojanala Platinum (204)", "Dr Kenneth Kaunda (205)", "Dr Ruth Segomotsi (206)",
    "Ngaka Modiri Molema (207)", "City of Matlosana (208)", "Ditsobotla (209)", "Greater Taung (210)", "Kagisano-Molopo (211)", "Kgetlengrivier (212)",
    "Lekwa-Teemane (213)", "Madibeng (214)", "Mahikeng (215)", "Mamusa (216)", "Maquassi Hills (217)", "Moretele (218)", "Moses Kotane (219)", "Naledi (220)",
    "Ramotshere Moiloa (221)", "Ratlou (222)", "Rustenburg (223)", "Tlokwe (224)", "Tswaing (225)", "Ventersdorp (226)", "Frances Baard (227)", "John Taolo Gaetsewe (228)",
    "Namakwa (229)", "Pixley ka Seme (230)", "Siyanda (231)", "Dikgatlong (232)", "Emthanjeni (233)", "Ga-Segonyana (234)", "Gamagara (235)", "Hantam (236)",
    "Joe Morolong (237)", "Kai !Garib (238)", "Kamiesberg (239)", "Kareeberg (240)", "Karoo Hoogland (241)", "Kgatelopele (242)", "Khâi-Ma (243)", "//Khara Hais (244)",
    "!Kheis (245)", "Magareng (246)", "Mier (247)", "Nama Khoi (248)", "Phokwane (249)", "Renosterberg (250)", "Richtersveld (251)", "Siyancuma (252)", "Siyathemba (253)",
    "Sol Plaatje (254)", "Thembelihle (255)", "Tsantsabane (256)", "Ubuntu (257)", "Umsobomvu (258)", "Mangaung (259)", "Fezile Dabi (260)", "Lejweleputswa (261)",
    "Mangaung (262)", "Thabo Mofutsanyana (263)", "Xhariep (264)", "Dihlabeng (265)", "Kopanong (266)", "Letsemeng (267)", "Mafube (268)", "Maluti-a-Phofung (269)",
    "Mangaung (270)", "Mantsopa (271)", "Masilonyana (272)", "Matjhabeng (273)", "Metsimaholo (274)", "Mohokare (275)", "Moqhaka (276)", "Nala (277)", "Naledi (278)",
    "Ngwathe (279)", "Nketoana (280)", "Phumelela (281)", "Setsoto (282)", "Tokologo (283)", "Tswelopele (284)"
  ];
  // Farmer handlers
  // Farmer handlers





  const angolaProvinces = [
    {
      province: "Bengo (01)",
      constituencies: [
        "Ambriz (001)",
        "Bula Atumba (002)",
        "Dande (003)",
        "Dembos (004)",
        "Nambuangongo (005)",
        "Pango Aluquém (006)",
        "Icolo e Bengo (007)"
      ]
    },
    {
      province: "Benguela (02)",
      constituencies: [
        "Benguela (008)",
        "Baía Farta (009)",
        "Balombo (010)",
        "Chongoroi (011)",
        "Cubal (012)",
        "Ganda (013)"
      ]
    },
    {
      province: "Bié (03)",
      constituencies: [
        "Camacupa (014)",
        "Catabola (015)",
        "Chinguar (016)",
        "Chitembo (017)",
        "Cuemba (018)",
        "Cuíto (019)",
        "Nharea (020)"
      ]
    },
    {
      province: "Cabinda (04)",
      constituencies: [
        "Belize (021)",
        "Buco Zau (022)",
        "Cabinda (Municipality) (023)"
      ]
    },
    {
      province: "Cuando Cubango (05)",
      constituencies: [
        "Mavinga (024)",
        "Rivungo (025)",
        "Longa (026)"
      ]
    },
    {
      province: "Cubango (06)",
      constituencies: [
        "Menongue (027)",
        "Cuchi (028)",
        "Calai (029)"
      ]
    },
    {
      province: "Cuanza Norte (07)",
      constituencies: [
        "Ambaca (030)",
        "Banga (031)",
        "Bolongongo (032)",
        "Cambambe (033)",
        "Cazengo (034)",
        "Golungo Alto (035)",
        "Gonguembo (036)",
        "Lucala (037)",
        "Samba Caju (038)",
        "Samba Leko (039)"
      ]
    },
    {
      province: "Cuanza Sul (08)",
      constituencies: [
        "Amboim (040)",
        "Cassongue (041)",
        "Conda (042)",
        "Ebo (043)",
        "Libolo (044)",
        "Mussende (045)",
        "Porto Amboim (046)",
        "Quibala (047)",
        "Seles (048)"
      ]
    },
    {
      province: "Cunene (09)",
      constituencies: [
        "Cahama (049)",
        "Cuanhama (050)",
        "Cuvelai (051)",
        "Namacunde (052)",
        "Ombadja (053)"
      ]
    },
    {
      province: "Huambo (10)",
      constituencies: [
        "Bailundo (054)",
        "Caála (055)",
        "Catchiungo (056)",
        "Chipipa (057)",
        "Huambo (Municipality) (058)",
        "Londuimbali (059)",
        "Mungo (060)",
        "Tchicala Tcholohanga (061)",
        "Ukuma (062)"
      ]
    },
    {
      province: "Huíla (11)",
      constituencies: [
        "Caconda (063)",
        "Caluquembe (064)",
        "Chicomba (065)",
        "Chipindo (066)",
        "Gambos (067)",
        "Humpata (068)",
        "Jamba (069)",
        "Lubango (Municipality) (070)",
        "Matala (071)",
        "Quilengues (072)",
        "Quipungo (073)"
      ]
    },
    {
      province: "Icolo e Bengo (12)",
      constituencies: [
        "Catete (074)",
        "Caxito (075)",
        "Quicama (076)",
        "Sequele (077)"
      ]
    },
    {
      province: "Luanda (13)",
      constituencies: [
        "Belas (078)",
        "Cazenga (079)",
        "Cacuaco (080)",
        "Kilamba Kiaxi (081)",
        "Luanda (Municipality) (082)"
      ]
    },
    {
      province: "Lunda Norte (14)",
      constituencies: [
        "Chitato (083)",
        "Cuango (084)",
        "Cuilo (085)",
        "Dundo (Municipality) (086)",
        "Lucapa (087)",
        "Xá-Muteba (088)"
      ]
    },
    {
      province: "Lunda Sul (15)",
      constituencies: [
        "Cacolo (089)",
        "Dala (090)",
        "Saurimo (Municipality) (091)",
        "Muconda (092)"
      ]
    },
    {
      province: "Malanje (16)",
      constituencies: [
        "Cacuso (093)",
        "Calandula (094)",
        "Cambundi-Catembo (095)",
        "Cangandala (096)",
        "Kunda-dia-Base (097)",
        "Luquembo (098)",
        "Malanje (Municipality) (099)",
        "Marimba (100)",
        "Massango (101)",
        "Mucari (102)"
      ]
    },
    {
      province: "Moxico (17)",
      constituencies: [
        "Alto Zambeze (103)",
        "Bundas (104)",
        "Cameia (105)",
        "Camanongue (106)",
        "Luena (Municipality) (107)",
        "Luchazes (108)",
        "Leua (109)"
      ]
    },
    {
      province: "Moxico Leste (18)",
      constituencies: [
        "Cazombo (110)",
        "Lóvua (111)",
        "Moxico (112)"
      ]
    },
    {
      province: "Namibe (19)",
      constituencies: [
        "Bibala (113)",
        "Camacuio (114)",
        "Moçâmedes (Municipality) (115)",
        "Tômbwa (116)"
      ]
    },
    {
      province: "Uíge (20)",
      constituencies: [
        "Alto Cauale (117)",
        "Ambuila (118)",
        "Bembe (119)",
        "Buengas (120)",
        "Damba (121)",
        "Macocola (122)",
        "Massango (123)",
        "Puri (124)",
        "Quimbele (125)",
        "Sanza Pombo (126)",
        "Songo (127)",
        "Uíge (Municipality) (128)",
        "Zombo (129)"
      ]
    },
    {
      province: "Zaire (21)",
      constituencies: [
        "Cuimba (130)",
        "Mbanza Congo (Municipality) (131)",
        "Nóqui (132)",
        "Soyo (133)",
        "Tomboco (134)"
      ]
    }
  ];
  const botswanaProvinces = [
    {
      province: "Central (27)",
      constituencies: [
        "Bobirwa (001)",
        "Mmadinare (002)",
        "Tonota (003)",
        "Nata-Gweta (004)",
        "Shoshong (005)",
        "Palapye (006)",
        "Serowe North (007)",
        "Serowe South (008)",
        "Serowe West (009)",
        "Boteti East (010)",
        "Boteti West (011)",
        "Mahalapye East (012)",
        "Mahalapye West (013)",
        "Tswapong North (014)",
        "Tswapong South (015)"
      ]
    },
    {
      province: "Chobe (67)",
      constituencies: [
        "Chobe (016)"
      ]
    },
    {
      province: "Ghanzi (65)",
      constituencies: [
        "Ghanzi (017)",
        "Charleshill (018)",
        "Ghanzi North (019)",
        "Ghanzi South (020)"
      ]
    },
    {
      province: "Kgalagadi (69)",
      constituencies: [
        "Kgalagadi North (021)",
        "Kgalagadi South (022)"
      ]
    },
    {
      province: "Kgatleng (31)",
      constituencies: [
        "Kgatleng Central (023)",
        "Kgatleng East (024)",
        "Kgatleng West (025)"
      ]
    },
    {
      province: "Kweneng (31)",
      constituencies: [
        "Mogoditshane East (026)",
        "Mogoditshane West (027)",
        "Gabane-Mmankgodi (028)",
        "Thamaga-Kumakwane (029)",
        "Molepolole North (030)",
        "Molepolole South (031)",
        "Letlhakeng-Lephephe (032)",
        "Takatokwane (033)"
      ]
    },
    {
      province: "North-East (26)",
      constituencies: [
        "Francistown East (034)",
        "Francistown South (035)",
        "Francistown West (036)",
        "Tati East (037)",
        "Tati West (038)"
      ]
    },
    {
      province: "North-West (Ngamiland) (66)",
      constituencies: [
        "Maun East (039)",
        "Maun North (040)",
        "Maun West (041)",
        "Ngami (042)",
        "Okavango East (043)",
        "Okavango West (044)"
      ]
    },
    {
      province: "South-East (24)",
      constituencies: [
        "Gaborone Central (045)",
        "Gaborone North (046)",
        "Gaborone South (047)",
        "Gaborone Bonnington North (048)",
        "Gaborone Bonnington South (049)",
        "Tlokweng (050)",
        "Ramotswa (051)",
        "Lobatse (052)"
      ]
    },
    {
      province: "Southern (62)",
      constituencies: [
        "Moshupa-Manyana (053)",
        "Kanye East (054)",
        "Kanye West (055)",
        "Goodhope-Mmathethe (056)",
        "Jwaneng-Mabutsane (057)",
        "Ghanzi North (058)",
        "Ghanzi South (059)"
      ]
    }
  ];
  const burundiProvinces = [
    {
      province: "Buhumuza (01)",
      constituencies: [
        "Butaganzwa (001)",
        "Butihinda (002)",
        "Cankuzo (003)",
        "Gisagara (004)",
        "Gisuru (005)",
        "Muyinga (006)",
        "Ruyigi (007)"
      ]
    },
    {
      province: "Bujumbura (02)",
      constituencies: [
        "Bubanza (008)",
        "Cibitoke (009)",
        "Mubimbi (010)",
        "Muha (011)",
        "Bukinanyana (012)",
        "Mpanda (013)",
        "Muhuta (014)",
        "Mukaza (015)",
        "Mugina (016)",
        "Mugongo-Manga (017)",
        "Ntahangwa (018)"
      ]
    },
    {
      province: "Burunga (03)",
      constituencies: [
        "Bururi (019)",
        "Matana (020)",
        "Makamba (021)",
        "Mpinga-Kayove (022)",
        "Mabanda (023)",
        "Rumonge (024)",
        "Rutana (025)"
      ]
    },
    {
      province: "Butanyerera (04)",
      constituencies: [
        "Busoni (026)",
        "Matongo (027)",
        "Kayanza (028)",
        "Kiremba (029)",
        "Kirundo (030)",
        "Muhanga (031)",
        "Mwumba (032)",
        "Tangara (033)"
      ]
    },
    {
      province: "Gitega (05)",
      constituencies: [
        "Bigendana (034)",
        "Karusi (035)",
        "Kiganda (036)",
        "Gishubi (037)",
        "Muramvya (038)",
        "Mwaro (039)",
        "Nyabihanga (040)",
        "Shombo (041)"
      ]
    }
  ];
  const eswatiniRegions = [
    {
      province: "Hhohho (01)",
      constituencies: [
        "Uhleni (001)",
        "Bulandzeni (002)",
        "Hhukwini (003)",
        "Lobamba (004)",
        "Lobamba Lomdzala (005)",
        "Mafutseni (006)",
        "Maphalaleni (007)",
        "Mbabane East (008)",
        "Mbabane West (009)",
        "Mhlangatane (010)",
        "Motjane (011)",
        "Nkhaba (012)",
        "Ntfonjeni (013)",
        "Pigg’s Peak (014)",
        "Timphisini (015)"
      ]
    },
    {
      province: "Manzini (02)",
      constituencies: [
        "Kukhanyeni (016)",
        "Hlambanyatsi (017)",
        "Kwaluseni (018)",
        "Lamgabhi (019)",
        "Lobamba (020)",
        "Mafutseni (021)",
        "Manzini North (022)",
        "Manzini South (023)",
        "Mkhiweni (024)",
        "Mtfongwaneni (025)",
        "Ngwempisi (026)",
        "Nhlambeni (027)",
        "Ntondozi (028)",
        "Phondo (029)",
        "Sigwe (030)",
        "Zombodze Emuva (031)"
      ]
    },
    {
      province: "Lubombo (03)",
      constituencies: [
        "Dvokodvweni (032)",
        "Hlane (033)",
        "Lugongolweni (034)",
        "Lomahasha (035)",
        "Lubuli (036)",
        "Matsanjeni North (037)",
        "Matsanjeni South (038)",
        "Mhlume (039)",
        "Mpholonjeni (040)",
        "Siphofaneni (041)",
        "Siteki (042)"
      ]
    },
    {
      province: "Shiselweni (04)",
      constituencies: [
        "Gege (043)",
        "Hosea (044)",
        "Kubuta (045)",
        "Maseyisini (046)",
        "Matsanjeni South (047)",
        "Mtsambama (048)",
        "Ngudzeni (049)",
        "Nkwene (050)",
        "Sandleni (051)",
        "Shiselweni I (052)",
        "Shiselweni II (053)",
        "Sigwe (054)",
        "Somntongo (055)",
        "Zombodze (056)"
      ]
    }
  ];
  const ethiopiaRegions = [
    {
      province: "Addis Ababa (01)",
      constituencies: [
        "Addis Ababa (001)",
        "Afar (002)",
        "Amhara (003)",
        "Benishangul-Gumuz (004)",
        "Dire Dawa (005)",
        "Gambela (006)",
        "Harari (007)",
        "Oromia (008)",
        "Sidama (009)",
        "Somali (010)",
        "Southern Nations (SNNPR) (011)",
        "Tigray (012)"
      ]
    },
    {
      province: "Afar (02)",
      constituencies: [
        "Asayita (013)",
        "Afambo (014)",
        "Dubti (015)",
        "Elidar (016)",
        "Berhale (017)",
        "Awash Fentale (018)",
        "Gewane (019)",
        "Amibara (020)",
        "Bure Mudaytu (021)",
        "Argoba (022)",
        "Dallol (023)",
        "Megale (024)",
        "Erebti (025)",
        "Teru (026)",
        "Hadaleala (027)",
        "Kori (028)",
        "Mille (029)",
        "Koneba (030)",
        "Dalifage (031)"
      ]
    },
    {
      province: "Amhara (03)",
      constituencies: [
        "Dangila (032)",
        "Fagita Lekoma (033)",
        "Guangua (034)",
        "Injibara (035)",
        "Jawi (036)",
        "Kemekem (037)",
        "Aneded (038)",
        "Dabat (039)",
        "Debark (040)",
        "Wegera (041)",
        "Chilga (042)",
        "Metemma (043)",
        "Quara (044)",
        "Tach Armachiho (045)",
        "Alefa (046)",
        "Debre Tabor (047)",
        "Fogera (048)",
        "Libo Kemkem (049)",
        "Farta (050)",
        "Dera (051)",
        "Simada (052)",
        "Ebenat (053)",
        "Woldia (054)",
        "Kobo (055)",
        "Lalibela (056)",
        "Guba Lafto (057)",
        "Meket (058)",
        "Raya Kobo (059)",
        "Dessie (060)",
        "Kombolcha (061)",
        "Tehuledere (062)",
        "Wereilu (063)",
        "Kalu (064)",
        "Wuchale (065)",
        "Kutaber (066)",
        "Debre Markos (067)",
        "Machakel (068)",
        "Bibugn (069)",
        "Dejen (070)",
        "Lumame (071)",
        "Shebel Berenta (072)",
        "Finote Selam (073)",
        "Bure (074)",
        "Yilmana Densa (075)",
        "Jabi Tehnan (076)",
        "Mecha (077)",
        "Bahir Dar City (078)"
      ]
    },
    {
      province: "Benishangul-Gumuz (04)",
      constituencies: [
        "Asosa (079)",
        "Sherkole (080)",
        "Bambasi (081)",
        "Menge (082)",
        "Kamashi (083)",
        "Agalo Mite (084)",
        "Hamer Bako (085)",
        "Gilgel Beles (086)",
        "Mandura (087)",
        "Pawe (088)",
        "Dangur (089)"
      ]
    },
    {
      province: "Dire Dawa (05)",
      constituencies: [
        "Dire Dawa City (090)",
        "Dire Dawa Rural (091)"
      ]
    },
    {
      province: "Gambela (06)",
      constituencies: [
        "Jikawo (092)",
        "Akobo (093)",
        "Makuey (094)",
        "Wentawo (095)",
        "Itang (096)",
        "Gog (097)",
        "Dimma (098)",
        "Abobo (099)"
      ]
    },
    {
      province: "Harari (07)",
      constituencies: [
        "Amir Nur (100)",
        "Aboker (101)",
        "Shenkor (102)",
        "Hakim (103)",
        "Sofi (104)",
        "Hakim (105)",
        "Jin'E (106)",
        "Erer (107)",
        "Aboker (108)"
      ]
    },
    {
      province: "Oromia (08)",
      constituencies: [
        "Adama (109)",
        "Bora (110)",
        "Lome (111)",
        "Dugda (112)",
        "Boset (113)",
        "Ambo (114)",
        "Dandi (115)",
        "Ginde Beret (116)",
        "Jeldu (117)",
        "Naannawa Ambo Town (118)",
        "Robe (119)",
        "Ginnir (120)",
        "Delo Mena (121)",
        "Agarfa (122)",
        "Asella (123)",
        "Robe (124)",
        "Digalu Tijo (125)",
        "Gololcha (126)",
        "Negele Borana (127)",
        "Bore (128)",
        "Uraga (129)",
        "Liben (130)",
        "Jimma (131)",
        "Agaro (132)",
        "Gomma (133)",
        "Limmu Kosa (134)",
        "Shashamane (135)",
        "Dodola (136)",
        "Tiyo (137)",
        "Harar (138)",
        "Haramaya (139)",
        "Kersa (140)",
        "Deder (141)",
        "Chiro (142)",
        "Gelemso (143)",
        "Guba Koricha (144)"
      ]
    },
    {
      province: "Sidama (09)",
      constituencies: [
        "Aleta Chuko (145)",
        "Aleta Wendo (146)",
        "Aroresa (147)",
        "Bensa (148)",
        "Borra (149)",
        "Chere (150)",
        "Dara (151)",
        "Doyogena (152)",
        "Hula (153)",
        "Loka Abaya (154)",
        "Malga (155)",
        "Wensho (156)",
        "Shebedino (157)",
        "Wolayita Sodo (158)",
        "Hawassa City (159)"
      ]
    },
    {
      province: "Somali (10)",
      constituencies: [
        "Jigjiga Town (160)",
        "Awbare (161)",
        "Kebri Beyah (162)",
        "Fafan (163)",
        "Degehabur (164)",
        "Gunagado (165)",
        "Hudet (166)",
        "Danan (167)",
        "Kebri Dahar (168)",
        "Shilabo (169)",
        "Adadle (170)",
        "Harshin (171)",
        "Dembel (172)",
        "Duhun (173)",
        "Gode (174)",
        "Dolobay (175)",
        "Hargelle (176)",
        "Moyale (177)",
        "Dolo (178)",
        "Filtu (179)",
        "Shinile (180)",
        "Afdem (181)",
        "Mieso (182)",
        "Misraq Gashamo (183)",
        "Bilcil (184)"
      ]
    },
    {
      province: "Southern Nations (SNNPR) (11)",
      constituencies: [
        "Arba Minch Zuria (185)",
        "Chencha (186)",
        "Dita Dermalo (187)",
        "Kemba (188)",
        "Bonk (189)",
        "Dila Town (190)",
        "Wenago (191)",
        "Bule (192)",
        "Yirgachefe (193)",
        "Hossana (194)",
        "Limo (195)",
        "Mirab Azernet Berbere (196)",
        "Soro (197)",
        "Durame (198)",
        "Angacha (199)",
        "Doyogena (200)",
        "Kacha Bira (201)",
        "Sodo Town (202)",
        "Damot Gale (203)",
        "Damot Woide (204)",
        "Boloso Sore (205)",
        "Worabe Town (206)",
        "Alicho Werero (207)",
        "Lanfro (208)",
        "Jinka (209)",
        "Benatsemay (210)",
        "Hamer (211)",
        "Nyangatom (212)",
        "Mizan Aman (213)",
        "Bonga (214)",
        "Tepi (215)",
        "Bonga (216)",
        "Decha (217)",
        "Gimbo (218)",
        "Tarcha (219)",
        "Loma (220)",
        "Mizan Aman (221)",
        "Sheko (222)",
        "Surma (223)"
      ]
    },
    {
      province: "Tigray (12)",
      constituencies: [
        "Mekelle (224)",
        "Hawzen (225)",
        "Kilte Awulaelo (226)",
        "Saesi Tsaedaemba (227)",
        "Degua Tembien (228)",
        "Hintalo Wajirat (229)",
        "Adigrat (230)",
        "Gulomahda (231)",
        "Kola Tembien (232)",
        "Wukro (233)",
        "Shire (234)",
        "Tselemti (235)",
        "Tahtay Adiyabo (236)",
        "Asgede Tsimbila (237)",
        "Alamata (238)",
        "Ofla (239)",
        "Raya Azebo (240)",
        "Endamehoni (241)",
        "La'ilai Adyabo (242)",
        "Welkait (243)",
        "Tahtay Koraro (244)"
      ]
    }
  ];

  const ghanaRegions = [
    {
      region: "WESTERN (01)",
      districts: [
        "JOMORO (A0101)",
        "ELLEMBELE (A0201)",
        "EVALUE AJOMORO GWIRA (A0301)",
        "AHANTA WEST (A0401)",
        "TAKORADI (A0501)",
        "SEKONDI (A0502)",
        "ESSIKADU-KETAN (A0503)",
        "EFFIA (A0601)",
        "KWESIMINTIM (A0602)",
        "SHAMA (A0701)",
        "WASSA EAST (A0801)",
        "MPOHOR (A0901)",
        "TARKWA NSUAEM (A1001)",
        "PRESTEA HUNI-VALLEY (A1101)",
        "WASSA AMENFI EAST (A1201)",
        "AMENFI CENTRAL (A1301)",
        "AMENFI WEST (A1401)"
      ]
    },
    {
      region: "CENTRAL (02)",
      districts: [
        "KOMENDA EDINA EGUAFO ABREM (B0101)",
        "CAPE COAST SOUTH (B0201)",
        "CAPE COAST NORTH (B0202)",
        "ABURA/ASEBU/KWAMANKESE (B0301)",
        "MFANTSEMAN (B0401)",
        "EKUMFI (B0501)",
        "AJUMAKO ENYAN ESIAM (B0601)",
        "GOMOA WEST (B0701)",
        "GOMOA CENTRAL (B0801)",
        "GOMOA EAST (B0901)",
        "EFFUTU (B1001)",
        "AWUTU SENYA WEST (B1101)",
        "AWUTU SENYA EAST (B1201)",
        "AGONA WEST (B1301)",
        "AGONA EAST (B1401)",
        "ASIKUMA/ODOBEN/BRAKWA (B1501)",
        "ASSIN CENTRAL (B1601)",
        "ASSIN NORTH (B1701)",
        "ASSIN SOUTH (B1801)",
        "TWIFO ATTI MORKWA (B1901)",
        "HEMANG LOWER DENKYIRA (B2001)",
        "UPPER DENKYIRA EAST (B2101)",
        "UPPER DENKYIRA WEST (B2201)"
      ]
    },
    {
      region: "GREATER ACCRA (03)",
      districts: [
        "BORTIANOR-NGLESHIE AMANFRO (C0101)",
        "DOMEABRA/OBOM (C0102)",
        "WEIJA / GBAWE (C0201)",
        "ANYAA/SOWUTUOM (C0301)",
        "TROBU (C0401)",
        "AMASAMAN (C0501)",
        "DOME/KWABENYA (C0601)",
        "MADINA (C0701)",
        "AYAWASO EAST (C0801)",
        "AYAWASO NORTH (C0901)",
        "AYAWASO CENTRAL (C1001)",
        "AYAWASO WEST WUOGON (C1101)",
        "OKAIKWEI SOUTH (C1201)",
        "ABLEKUMA SOUTH (C1202)",
        "ODODODIODIOO (C1203)",
        "OKAIKWEI CENTRAL (C1301)",
        "OKAIKWEI NORTH (C1302)",
        "ABLEKUMA NORTH (C1401)",
        "ABLEKUMA CENTRAL (C1501)",
        "ABLEKUMA WEST (C1601)",
        "KORLE KLOTTEY (C1701)",
        "DADEKOTOPON (C1801)",
        "LEDZOKUKU (C1901)",
        "KROWOR (C2001)",
        "TEMA EAST (C2101)",
        "TEMA CENTRAL (C2102)",
        "TEMA-WEST (C2201)",
        "KPONE KATAMANSO (C2301)",
        "ASHAIMAN (C2401)",
        "ADENTAN (C2501)",
        "SHAI- OSUDOKU (C2601)",
        "NINGO PRAMPRAM (C2701)",
        "SEGE (C2801)",
        "ADA (C2901)"
      ]
    },
    {
      region: "VOLTA (04)",
      districts: [
        "KETA (D0101)",
        "ANLO (D0201)",
        "KETU SOUTH (D0301)",
        "KETU NORTH (D0401)",
        "AKATSI SOUTH (D0501)",
        "AKATSI NORTH (D0601)",
        "SOUTH TONGU (D0701)",
        "CENTRAL TONGU (D0801)",
        "NORTH TONGU (D0901)",
        "ADAKLU (D1001)",
        "AGOTIME-ZIOPE (D1101)",
        "HO CENTRAL (D1201)",
        "HO WEST (D1301)",
        "SOUTH DAYI (D1401)",
        "KPANDO (D1501)",
        "NORTH DAYI (D1601)",
        "HOHOE (D1701)",
        "AFADJATO SOUTH (D1801)"
      ]
    },
    {
      region: "EASTERN (05)",
      districts: [
        "ASUOGYAMAN (E0101)",
        "LOWER MANYA KROBO (E0201)",
        "UPPER MANYA KROBO (E0301)",
        "YILO KROBO (E0401)",
        "NEW JUABEN SOUTH (E0501)",
        "NEW JUABEN NORTH (E0601)",
        "AKROPONG (E0701)",
        "OKERE (E0801)",
        "AKUAPEM SOUTH (E0901)",
        "NSAWAM/ADOAGYIRI (E1001)",
        "SUHUM (E1101)",
        "AYENSUANO (E1201)",
        "LOWER WEST AKIM (E1301)",
        "UPPER WEST AKIM (E1401)",
        "AKIM ODA (E1501)",
        "ASENE/AKROSO/MANSO (E1601)",
        "AKIM SWEDRU (E1701)",
        "ACHIASE (E1801)",
        "OFOASE/AYIREBI (E1901)",
        "KADE (E2001)",
        "AKWATIA (E2101)",
        "ABIREM (E2201)",
        "ABUAKWA SOUTH (E2301)",
        "ABUAKWA NORTH (E2401)",
        "ATIWA WEST (E2501)",
        "ATIWA EAST (E2601)",
        "FANTEAKWA NORTH (E2701)",
        "FANTEAKWA SOUTH (E2801)",
        "NKAWKAW (E2901)",
        "MPRAESO (E3001)",
        "ABETIFI (E3101)",
        "AFRAM PLAINS NORTH (E3201)",
        "AFRAM PLAINS SOUTH (E3301)"
      ]
    },
    {
      region: "ASHANTI (06)",
      districts: [
        "NEW EDUBIASE (F0101)",
        "AKROFUOM (F0201)",
        "FOMENA (F0301)",
        "ADANSI ASOKWA (F0401)",
        "OBUASI WEST (F0501)",
        "OBUASI EAST (F0601)",
        "BEKWAI (F0701)",
        "BOSOME FREHO (F0801)",
        "ODOTOBIRI (F0901)",
        "MANSO NKWANTA (F1001)",
        "MANSO ADUBIA (F1101)",
        "ATWIMA NWABIAGYA SOUTH (F1201)",
        "ATWIMA NWABIAGYA NORTH (F1301)",
        "ATWIMA MPONUA (F1401)",
        "BOSOMTWE (F1501)",
        "ATWIMA KWANWOMA (F1601)",
        "BANTAMA (F1701)",
        "NHYIAESO (F1702)",
        "MANHYIA SOUTH (F1703)",
        "MANHYIA NORTH (F1704)",
        "SUBIN (F1705)",
        "KWADASO (F1801)",
        "OLD TAFO (F1901)",
        "SUAME (F2001)",
        "ASOKWA (F2101)",
        "OFORIKROM (F2201)",
        "ASAWASE (F2301)",
        "KWABRE EAST (F2401)",
        "AFIGYA KWABRE SOUTH (F2501)",
        "AFIGYA KWABRE NORTH (F2601)",
        "JUABEN (F2701)",
        "EJISU (F2801)",
        "ASANTE AKIM SOUTH (F2901)",
        "ASANTE AKIM CENTRAL (F3001)",
        "ASANTE AKIM NORTH (F3101)",
        "EFFIDUASE / ASOKORE (F3201)",
        "KUMAWU (F3301)",
        "SEKYERE AFRAM PLAINS (F3401)",
        "NSUTA/KWAMANG/BEPOSO (F3501)",
        "MAMPONG (F3601)",
        "EJURA SEKYEDUMASE (F3701)",
        "AFIGYA SEKYERE EAST (F3801)",
        "OFFINSO SOUTH (F3901)",
        "OFFINSO NORTH (F4001)",
        "AHAFO ANO SOUTH WEST (F4101)",
        "AHAFO ANO SOUTH EAST (F4201)",
        "AHAFO ANO NORTH (F4301)"
      ]
    },
    {
      region: "WESTERN NORTH (07)",
      districts: [
        "AOWIN (G0101)",
        "SUAMAN (G0201)",
        "BIBIANI-ANHWIASO-BEKWAI (G0301)",
        "SEFWI WIAWSO (G0401)",
        "SEFWI AKONTOMBRA (G0501)",
        "JUABOSO (G0601)",
        "BODI (G0701)",
        "BIA WEST (G0801)",
        "BIA EAST (G0901)"
      ]
    },
    {
      region: "AHAFO (08)",
      districts: [
        "ASUNAFO SOUTH (H0101)",
        "ASUNAFO NORTH (H0201)",
        "ASUTIFI SOUTH (H0301)",
        "ASUTIFI NORTH (H0401)",
        "TANO SOUTH (H0501)",
        "TANO NORTH (H0601)"
      ]
    },
    {
      region: "BONO (09)",
      districts: [
        "SUNYANI EAST (J0101)",
        "SUNYANI WEST (J0201)",
        "DORMAA WEST (J0301)",
        "DORMAA CENTRAL (J0401)",
        "DORMAA EAST (J0501)",
        "BEREKUM EAST (J0601)",
        "BEREKUM WEST (J0701)",
        "JAMAN SOUTH (J0801)",
        "JAMAN NORTH (J0901)",
        "BANDA (J1001)",
        "TAIN (J1101)",
        "WENCHI (J1201)"
      ]
    },
    {
      region: "BONO EAST (10)",
      districts: [
        "TECHIMAN (K0101)",
        "KINTAMPO NORTH (K0201)",
        "KINTAMPO SOUTH (K0301)",
        "NKORANZA NORTH (K0401)",
        "NKORANZA SOUTH (K0501)",
        "ATEBUBU/AMANTIN (K0601)",
        "PRU WEST (K0701)",
        "PRU EAST (K0801)",
        "SENE WEST (K0901)",
        "SENE EAST (K1001)",
        "TECHIMAN NORTH (K1101)"
      ]
    },
    {
      region: "OTI (11)",
      districts: [
        "BUEM (L0101)",
        "BIAKOYE (L0201)",
        "AKAN (L0301)",
        "KRACHI EAST (L0401)",
        "KRACHI WEST (L0501)",
        "KRACHI-NCHUMURU (L0601)",
        "NKWANTA SOUTH (L0701)",
        "NKWANTA NORTH (L0801)"
      ]
    },
    {
      region: "NORTHERN (12)",
      districts: [
        "KPANDAI (M0101)",
        "BIMBILLA (M0201)",
        "WULENSI (M0301)",
        "ZABZUGU (M0401)",
        "TATALE/SANGULI (M0501)",
        "YENDI (M0601)",
        "MION (M0701)",
        "SABOBA (M0801)",
        "GUSHEGU (M0901)",
        "KARAGA (M1001)",
        "SAVELUGU (M1101)",
        "NANTON (M1201)",
        "TAMALE SOUTH (M1301)",
        "TAMALE CENTRAL (M1302)",
        "SAGNARIGU (M1401)",
        "TAMALE NORTH (M1402)",
        "TOLON (M1501)",
        "KUMBUNGU (M1601)"
      ]
    },
    {
      region: "SAVANNAH (13)",
      districts: [
        "BOLE/BAMBOI (N0101)",
        "SAWLA TUNA KALBA (N0201)",
        "DAMONGO (N0301)",
        "DABOYA/MANKARIGU (N0401)",
        "YAPEI-KUSAWGU (N0501)",
        "SALAGA SOUTH (N0601)",
        "SALAGA NORTH (N0701)"
      ]
    },
    {
      region: "UPPER WEST (14)",
      districts: [
        "WA CENTRAL (P0101)",
        "WA WEST (P0201)",
        "WA EAST (P0301)",
        "NADOWLI/KALEO (P0401)",
        "DAFFIAMA/BUSSIE/ISSA (P0501)",
        "JIRAPA (P0601)",
        "LAMBUSSIE (P0701)",
        "LAWRA (P0801)",
        "NANDOM (P0901)",
        "SISSALA WEST (P1001)",
        "SISSALA EAST (P1101)"
      ]
    },
    {
      region: "NORTH EAST (15)",
      districts: [
        "WALEWALE (Q0101)",
        "YAGABA /KUBORI (Q0201)",
        "NALERIGU / GAMBAGA (Q0301)",
        "BUNKPURUGU (Q0401)",
        "YUNYOO (Q0501)",
        "CHEREPONI (Q0601)"
      ]
    },
    {
      region: "UPPER EAST (16)",
      districts: [
        "BUILSA SOUTH (R0101)",
        "BUILSA NORTH (R0201)",
        "KASSENA/NANKANA EAST (R0301)",
        "KASSENA/NANKANA WEST (R0401)",
        "BOLGATANGA CENTRAL (R0501)",
        "BOLGATANGA EAST (R0601)",
        "BONGO (R0701)",
        "TALENSI (R0801)",
        "NABDAM (R0901)",
        "BAWKU WEST (R1001)",
        "BAWKU (R1101)",
        "PUSIGA (R1201)",
        "GARU (R1301)",
        "TEMPANE (R1401)",
        "BINDURI (R1501)"
      ]
    }
  ];
  const lesothoDistricts = [
    {
      district: "Berea (01)",
      constituencies: [
        "Bela-Bela (001)",
        "Khafung (002)",
        "Khubetsoana (003)",
        "Mabote (004)",
        "Makhoroana (005)",
        "Malimong (006)",
        "Mosalemane (007)",
        "Teyateyaneng (008)",
        "Thuathe (009)",
        "Tšoana-Makhulo (010)",
        "Kolonyama (011)",
        "Mapoteng (012)",
        "Seponono (013)"
      ]
    },
    {
      district: "Butha-Buthe (02)",
      constituencies: [
        "Butha-Buthe (014)",
        "Hololo (015)",
        "Mechachane (016)",
        "Motete (017)",
        "Qalo (018)"
      ]
    },
    {
      district: "Leribe (03)",
      constituencies: [
        "Hlotse (019)",
        "Kolonyama (020)",
        "Leribe (021)",
        "Mahobong (022)",
        "Maliba-Matšo (023)",
        "Maputsoe (024)",
        "Matlakeng (025)",
        "Moselinyane (026)",
        "Mphosong (027)",
        "Peka (028)",
        "Pela-Tšoeu (029)",
        "Thaba-Phatšoa (030)",
        "Tsikoane (031)"
      ]
    },
    {
      district: "Mafeteng (04)",
      constituencies: [
        "Mafeteng (032)",
        "Thaba-Phechela (033)",
        "Matelile (034)",
        "Qalabane (035)",
        "Maliepetsane (036)",
        "Thabana-Morena (037)",
        "Kolo (038)",
        "Tsakholo (039)",
        "Phokalla (040)"
      ]
    },
    {
      district: "Maseru (05)",
      constituencies: [
        "Abia (041)",
        "Koro-Koro (042)",
        "Likotsi (043)",
        "Lithabaneng (044)",
        "Lithoteng (045)",
        "Maama (046)",
        "Machache (047)",
        "Majoe-a-Litšoene (048)",
        "Makhaleng (049)",
        "Maletsunyane (050)",
        "Maseru Central (051)",
        "Matala (052)",
        "Matsieng (053)",
        "Motimposo (054)",
        "Qeme (055)",
        "Qoaling (056)",
        "Rothe (057)",
        "Thetsane (058)"
      ]
    },
    {
      district: "Mohale's Hoek (06)",
      constituencies: [
        "Hloahloeng (059)",
        "Mekaling (060)",
        "Mohale's Hoek (061)",
        "Mpharane (062)",
        "Phamong (063)",
        "Taung (064)",
        "Tsoelike (065)",
        "Qhoaling (066)"
      ]
    },
    {
      district: "Mokhotlong (07)",
      constituencies: [
        "Bobatsi (067)",
        "Malingoaneng (068)",
        "Mokhotlong (069)",
        "Senqu (070)"
      ]
    },
    {
      district: "Qacha's Nek (08)",
      constituencies: [
        "Lebakeng (071)",
        "Qacha's Nek (072)",
        "Tsoelike (073)"
      ]
    },
    {
      district: "Quthing (09)",
      constituencies: [
        "Moyeni (074)",
        "Qhoali (075)",
        "Mount Moorosi (076)",
        "Sebapala (077)",
        "Tele (078)"
      ]
    },
    {
      district: "Thaba-Tseka (10)",
      constituencies: [
        "Mantšonyane (079)",
        "Mashai (080)",
        "Semena (081)",
        "Thaba-Tseka (082)",
        "Sehonghong (083)",
        "Seshote (084)",
        "Lesobeng (085)"
      ]
    }
  ];
  const malawiRegions = [
    {
      region: "Northern (01)",
      districts: [
        "Chitipa (001)",
        "Karonga (002)",
        "Karonga Town (003)",
        "Likoma (004)",
        "Mzimba (005)",
        "Nkhata Bay (006)",
        "Rumphi (007)"
      ]
    },
    {
      region: "Central (02)",
      districts: [
        "Dedza (008)",
        "Dowa (009)",
        "Kasungu (010)",
        "Kasungu Municipality (011)",
        "Lilongwe (012)",
        "Lilongwe City (013)",
        "Mchinji (014)",
        "Nkhotakota (015)",
        "Ntcheu (016)",
        "Ntchisi (017)",
        "Salima (018)"
      ]
    },
    {
      region: "Southern (03)",
      districts: [
        "Balaka (019)",
        "Blantyre (020)",
        "Blantyre City (021)",
        "Chikwawa (022)",
        "Chiradzulu (023)",
        "Machinga (024)",
        "Mangochi (025)",
        "Mangochi Town (026)",
        "Mulanje (027)",
        "Mwanza (028)",
        "Neno (029)",
        "Nsanje (030)",
        "Phalombe (031)",
        "Thyolo (032)",
        "Zomba (033)",
        "Zomba City (034)"
      ]
    }
  ];
  const mozambiqueProvinces = [
    {
      province: "Cabo Delgado (01)",
      districts: [
        "Ancuabe (001)",
        "Balama (002)",
        "Chiúre (003)",
        "Ibo (004)",
        "Macomia (005)",
        "Mecúfi (006)",
        "Meluco (007)",
        "Metuge (008)",
        "Mocímboa da Praia (009)",
        "Montepuez (010)",
        "Mueda (011)",
        "Muidumbe (012)",
        "Namuno (013)",
        "Nangade (014)",
        "Palma (015)",
        "Pemba-Metuge (includes Pemba city) (016)",
        "Quissanga (017)"
      ]
    },
    {
      province: "Gaza (02)",
      districts: [
        "Bilene Macia (018)",
        "Chibuto (019)",
        "Chicualacuala (020)",
        "Chigubo (021)",
        "Chókwè (022)",
        "Guijá (023)",
        "Mabalane (024)",
        "Manjacaze (025)",
        "Massangena (026)",
        "Massingir (027)",
        "Xai-Xai (028)"
      ]
    },
    {
      province: "Inhambane (03)",
      districts: [
        "Funhalouro (029)",
        "Govuro (030)",
        "Homoine (031)",
        "Inharrime (032)",
        "Inhassoro (033)",
        "Jangamo (034)",
        "Mabote (035)",
        "Massinga (036)",
        "Maxixe (037)",
        "Morrumbene (038)",
        "Panda (039)",
        "Vilanculos (040)",
        "Zavala (041)"
      ]
    },
    {
      province: "Manica (04)",
      districts: [
        "Báruè (042)",
        "Gondola (043)",
        "Guro (044)",
        "Machaze (045)",
        "Macossa (046)",
        "Manica (047)",
        "Mossurize (048)",
        "Sussundenga (049)",
        "Tambara (050)"
      ]
    },
    {
      province: "Maputo City (05)",
      districts: [
        "Maputo City (051)"
      ]
    },
    {
      province: "Maputo (06)",
      districts: [
        "Boane (052)",
        "Magude (053)",
        "Manhiça (054)",
        "Marracuene (055)",
        "Matutuíne (056)",
        "Moamba (057)",
        "Namaacha (058)"
      ]
    },
    {
      province: "Nampula (07)",
      districts: [
        "Angoche (059)",
        "Eráti (060)",
        "Lalaua (061)",
        "Malema (062)",
        "Meconta (063)",
        "Mecubúri (064)",
        "Memba (065)",
        "Mogincual (066)",
        "Mogovolas (067)",
        "Moma (068)",
        "Monapo (069)",
        "Mossuril (070)",
        "Muecate (071)",
        "Murrupula (072)",
        "Nacala-a-Velha (073)",
        "Nacarôa (074)",
        "Nampula (075)",
        "Ribáuè (076)"
      ]
    },
    {
      province: "Niassa (08)",
      districts: [
        "Cuamba (077)",
        "Lago (078)",
        "Lichinga (079)",
        "Majune (080)",
        "Mandimba (081)",
        "Marrupa (082)",
        "Maúa (083)",
        "Mavago (084)",
        "Mecanhelas (085)",
        "Mecula (086)",
        "Metarica (087)",
        "Muembe (088)",
        "N'gauma (089)",
        "Nipepe (090)",
        "Sanga (091)"
      ]
    },
    {
      province: "Sofala (09)",
      districts: [
        "Buzi (092)",
        "Caia (093)",
        "Chemba (094)",
        "Cheringoma (095)",
        "Chibabava (096)",
        "Dondo (097)",
        "Gorongosa (098)",
        "Marromeu (099)",
        "Machanga (100)",
        "Maringué (101)",
        "Muanza (102)",
        "Nhamatanda (103)"
      ]
    },
    {
      province: "Tete (10)",
      districts: [
        "Angónia (104)",
        "Cahora-Bassa (105)",
        "Changara (106)",
        "Chifunde (107)",
        "Chiuta (108)",
        "Doa (109)",
        "Macanga (110)",
        "Magoé (111)",
        "Marávia (112)",
        "Moatize (113)",
        "Mutarara (114)",
        "Tsangano (115)",
        "Zumbo (116)"
      ]
    },
    {
      province: "Zambezia (11)",
      districts: [
        "Alto Molocue (117)",
        "Chinde (118)",
        "Gilé (119)",
        "Gurué (120)",
        "Ile (121)",
        "Inhassunge (122)",
        "Lugela (123)",
        "Maganja da Costa (124)",
        "Milange (125)",
        "Mocuba (126)",
        "Mopeia (127)",
        "Morrumbala (128)",
        "Namacurra (129)",
        "Namarrói (130)",
        "Nicoadala (131)",
        "Pebane (132)"
      ]
    }
  ];
  const nigeriaRegions = [
    {
      region: "North Central (NC) (001)",
      states: [
        "Benue (001)",
        "Kogi (002)",
        "Kwara (003)",
        "Nasarawa (004)",
        "Niger (005)",
        "Plateau (006)"
      ]
    },
    {
      region: "North East (NE) (002)",
      states: [
        "Adamawa (007)",
        "Bauchi (008)",
        "Borno (009)",
        "Gombe (010)",
        "Taraba (011)",
        "Yobe (012)"
      ]
    },
    {
      region: "North West (NW) (003)",
      states: [
        "Jigawa (013)",
        "Kaduna (014)",
        "Kano (015)",
        "Katsina (016)",
        "Kebbi (017)",
        "Sokoto (018)",
        "Zamfara (019)"
      ]
    },
    {
      region: "South East (SE) (004)",
      states: [
        "Abia State (020)",
        "Anambra State (021)",
        "Ebonyi State (022)",
        "Enugu State (023)",
        "Imo State (024)"
      ]
    },
    {
      region: "South South (SS) (005)",
      states: [
        "Akwa Ibom (025)",
        "Bayelsa (026)",
        "Cross River (027)",
        "Delta (028)",
        "Edo (029)",
        "Rivers (030)"
      ]
    },
    {
      region: "South West (SW) (006)",
      states: [
        "Ekiti (031)",
        "Lagos (032)",
        "Ogun (033)",
        "Ondo (034)",
        "Osun (035)",
        "Oyo (036)"
      ]
    }
  ];
  const rwandaProvinces = [
    {
      province: "City of Kigali (01)",
      districts: [
        "Gasabo (001)",
        "Kicukiro (002)",
        "Nyarugenge (003)"
      ]
    },
    {
      province: "Eastern (02)",
      districts: [
        "Bugesera (004)",
        "Gatsibo (005)",
        "Kayonza (006)",
        "Kirehe (007)",
        "Ngoma (008)",
        "Nyagatare (009)",
        "Rwamagana (010)"
      ]
    },
    {
      province: "Northern (03)",
      districts: [
        "Burera (011)",
        "Gakenke (012)",
        "Gicumbi (013)",
        "Musanze (014)",
        "Rulindo (015)"
      ]
    },
    {
      province: "Southern (04)",
      districts: [
        "Gisagara (016)",
        "Huye (017)",
        "Kamonyi (018)",
        "Muhanga (019)",
        "Nyamagabe (020)",
        "Nyanza (021)",
        "Nyaruguru (022)",
        "Ruhango (023)"
      ]
    },
    {
      province: "Western (05)",
      districts: [
        "Karongi (024)",
        "Ngororero (025)",
        "Nyabihu (026)",
        "Nyamasheke (027)",
        "Rubavu (028)",
        "Rusizi (029)",
        "Rutsiro (030)"
      ]
    }
  ];
  const senegalRegions = [
    {
      region: "Dakar (01)",
      departments: [
        "Dakar (001)",
        "Guédiawaye (002)",
        "Pikine (003)",
        "Rufisque (004)"
      ]
    },
    {
      region: "Diourbel (02)",
      departments: [
        "Bambey (005)",
        "Diourbel (006)",
        "Mbacké (007)"
      ]
    },
    {
      region: "Fatick (03)",
      departments: [
        "Fatick (008)",
        "Foundiougne (009)",
        "Gossas (010)"
      ]
    },
    {
      region: "Kaffrine (04)",
      departments: [
        "Birkilane (011)",
        "Kaffrine (012)",
        "Koungheul (013)",
        "Malem Hodar (014)"
      ]
    },
    {
      region: "Kaolack (05)",
      departments: [
        "Guinguinéo (015)",
        "Kaolack (016)",
        "Nioro du Rip (017)"
      ]
    },
    {
      region: "Kedougou (06)",
      departments: [
        "Kédougou (018)",
        "Salémata (019)",
        "Saraya (020)"
      ]
    },
    {
      region: "Kolda (07)",
      departments: [
        "Kolda (021)",
        "Médina Yoro Foulah (022)",
        "Vélingara (023)"
      ]
    },
    {
      region: "Louga (08)",
      departments: [
        "Kébémer (024)",
        "Linguère (025)",
        "Louga (026)"
      ]
    },
    {
      region: "Matam (09)",
      departments: [
        "Kanel (027)",
        "Matam (028)",
        "Ranérou-Ferlo (029)"
      ]
    },
    {
      region: "Saint-Louis (10)",
      departments: [
        "Dagana (030)",
        "Podor (031)",
        "Saint-Louis (032)"
      ]
    },
    {
      region: "Sedhiou (11)",
      departments: [
        "Bounkiling (033)",
        "Goudomp (034)",
        "Sédhiou (035)"
      ]
    },
    {
      region: "Tambacounda (12)",
      departments: [
        "Bakel (036)",
        "Goudiry (037)",
        "Koumpentoum (038)",
        "Tambacounda (039)"
      ]
    },
    {
      region: "Thies (13)",
      departments: [
        "M'bour (040)",
        "Thiès (041)",
        "Tivaouane (042)"
      ]
    },
    {
      region: "Ziguinchor (14)",
      departments: [
        "Bignona (043)",
        "Oussouye (044)",
        "Ziguinchor (045)"
      ]
    }
  ];
  const tanzaniaRegions = [
    {
      region: "Arusha (01)",
      districts: [
        "Arusha Urban (001)",
        "Arumeru East (002)",
        "Arumeru West (003)",
        "Babati Urban (004)",
        "Babati Rural (005)",
        "Karatu (006)",
        "Karatu (007)",
        "Longido (008)",
        "Monduli (009)",
        "Ngorongoro (010)",
        "Simanjiro (011)"
      ]
    },
    {
      region: "Dar es Salaam (02)",
      districts: [
        "Ilala (012)",
        "Kinondoni (013)",
        "Temeke (014)",
        "Ubungo (015)",
        "Kigamboni (016)",
        "Kinondoni Urban (017)",
        "Mbagala (018)",
        "Kibamba (019)"
      ]
    },
    {
      region: "Dodoma (03)",
      districts: [
        "Dodoma Urban (020)",
        "Bahi (021)",
        "Chamwino (022)",
        "Chamwino (023)",
        "Kongwa (024)",
        "Mpwapwa (025)",
        "Mpwapwa (026)",
        "Singida North (027)",
        "Singida Rural (028)"
      ]
    },
    {
      region: "Geita (04)",
      districts: [
        "Geita (029)",
        "Bukombe (030)",
        "Chato (031)",
        "Nyang'hwale (032)",
        "Mbogwe (033)"
      ]
    },
    {
      region: "Iringa (05)",
      districts: [
        "Iringa Urban (034)",
        "Iringa Rural (035)",
        "Kilolo (036)",
        "Makete (037)",
        "Mufindi North (038)",
        "Mufindi South (039)"
      ]
    },
    {
      region: "Kagera (06)",
      districts: [
        "Bukoba Urban (040)",
        "Bukoba Rural (041)",
        "Biharamulo East (042)",
        "Biharamulo West (043)",
        "Chato (044)",
        "Karagwe (045)",
        "Kyerwa (046)",
        "Missenyi (047)",
        "Ngara (048)"
      ]
    },
    {
      region: "Katavi (07)",
      districts: [
        "Mlele (049)",
        "Mpanda Urban (050)",
        "Mpanda Rural (051)"
      ]
    },
    {
      region: "Kigoma (08)",
      districts: [
        "Kigoma Urban (052)",
        "Kigoma Rural (053)",
        "Buhigwe (054)",
        "Kasulu Urban (055)",
        "Kasulu Rural (056)",
        "Kibondo (057)",
        "Uvinza (058)"
      ]
    },
    {
      region: "Kilimanjaro (09)",
      districts: [
        "Hai (059)",
        "Moshi Urban (060)",
        "Moshi Rural (061)",
        "Mwanga (062)",
        "Rombo (063)",
        "Same (064)",
        "Siha (065)"
      ]
    },
    {
      region: "Lindi (10)",
      districts: [
        "Lindi Urban (066)",
        "Lindi Rural (067)",
        "Kilwa (068)",
        "Nachingwea (069)",
        "Ruangwa (070)"
      ]
    },
    {
      region: "Manyara (11)",
      districts: [
        "Babati Urban (071)",
        "Babati Rural (072)",
        "Hanang (073)",
        "Kiteto (074)",
        "Mbulu (075)",
        "Simanjiro (076)"
      ]
    },
    {
      region: "Mara (12)",
      districts: [
        "Bunda (077)",
        "Butiama (078)",
        "Musoma Urban (079)",
        "Musoma Rural (080)",
        "Serengeti (081)",
        "Tarime (082)",
        "Rorya (083)"
      ]
    },
    {
      region: "Mbeya (13)",
      districts: [
        "Mbeya Urban (084)",
        "Mbeya Rural (085)",
        "Chunya (086)",
        "Ileje (087)",
        "Kyela (088)",
        "Mbozi (089)",
        "Rungwe (090)"
      ]
    },
    {
      region: "Mjini Magharibi (14)",
      districts: [
        "Magomeni (091)",
        "Wete (092)",
        "Chake-Chake (093)"
      ]
    },
    {
      region: "Morogoro (15)",
      districts: [
        "Morogoro Urban (094)",
        "Morogoro Rural (095)",
        "Kilosa (096)",
        "Kilombero (097)",
        "Mvomero (098)",
        "Ulanga (099)"
      ]
    },
    {
      region: "Mtwara (16)",
      districts: [
        "Mtwara Urban (100)",
        "Mtwara Rural (101)",
        "Masasi (102)",
        "Newala (103)",
        "Tandahimba (104)"
      ]
    },
    {
      region: "Mwanza (17)",
      districts: [
        "Mwanza Urban (105)",
        "Magu (106)",
        "Misungwi (107)",
        "Sengerema (108)",
        "Kwimba (109)",
        "Kwimba (110)",
        "Geita (111)",
        "Ukerewe (112)"
      ]
    },
    {
      region: "Njombe (18)",
      districts: [
        "Njombe Urban (113)",
        "Njombe Rural (114)",
        "Ludewa (115)",
        "Makete (116)",
        "Wanging'ombe (117)"
      ]
    },
    {
      region: "Pemba North (19)",
      districts: [
        "Wete (118)",
        "Chake-Chake (119)"
      ]
    },
    {
      region: "Pemba South (20)",
      districts: [
        "Mkoani (120)",
        "Chake-Chake (121)"
      ]
    },
    {
      region: "Pwani (21)",
      districts: [
        "Bagamoyo (122)",
        "Kibaha Urban (123)",
        "Kibaha Urban (124)",
        "Kibaha Rural (125)",
        "Kisarawe (126)",
        "Mafia (127)",
        "Mkuranga (128)",
        "Rufiji (129)",
        "Kisarawe (130)"
      ]
    },
    {
      region: "Rukwa (22)",
      districts: [
        "Sumbawanga Urban (131)",
        "Sumbawanga Rural (132)",
        "Nkasi (133)",
        "Mpanda (134)"
      ]
    },
    {
      region: "Ruvuma (23)",
      districts: [
        "Songea Urban (135)",
        "Songea Rural (136)",
        "Mbinga (137)",
        "Tunduru North (138)",
        "Tunduru South (139)",
        "Namtumbo (140)",
        "Peramiho (141)"
      ]
    },
    {
      region: "Shinyanga (24)",
      districts: [
        "Shinyanga Urban (142)",
        "Shinyanga Urban (143)",
        "Bariadi (144)",
        "Bukombe (145)",
        "Kahama (146)",
        "Kishapu (147)",
        "Maswa (148)",
        "Meatu (149)",
        "Msalala (150)"
      ]
    },
    {
      region: "Simiyu (25)",
      districts: [
        "Bariadi (151)",
        "Busega (152)",
        "Itilima (153)",
        "Maswa (154)",
        "Meatu (155)"
      ]
    },
    {
      region: "Singida (26)",
      districts: [
        "Singida Urban (156)",
        "Singida Rural (157)",
        "Iramba (158)",
        "Manyoni (159)",
        "Mkalama (160)"
      ]
    },
    {
      region: "Songwe (27)",
      districts: [
        "Songwe (161)",
        "Mbozi (162)",
        "Momba (163)",
        "Ileje (164)"
      ]
    },
    {
      region: "Tabora (28)",
      districts: [
        "Tabora Urban (165)",
        "Tabora Rural (166)",
        "Igunga (167)",
        "Nzega (168)",
        "Sikonge (169)",
        "Sikonge (170)",
        "Urambo (171)"
      ]
    },
    {
      region: "Tanga (29)",
      districts: [
        "Tanga Urban (172)",
        "Muheza (173)",
        "Pangani (174)",
        "Korogwe Urban (175)",
        "Korogwe Rural (176)",
        "Handeni Urban (177)",
        "Handeni Rural (178)",
        "Kilindi (179)",
        "Lushoto (180)",
        "Mkinga (181)",
        "Bumbuli (182)"
      ]
    }
  ];
  const ugandaRegions = [
    {
      region: "Northern (01)",
      districts: [
        "Agago (001)",
        "Amolatar (002)",
        "Apac (003)",
        "Gulu (004)",
        "Kaberamaido (005)",
        "Kiryandongo (006)",
        "Kitgum (007)",
        "Lamwo (008)",
        "Lira (009)",
        "Nakapiripirit (010)",
        "Nwoya (011)",
        "Otuke (012)",
        "Pader (013)",
        "Pakwach (014)",
        "Yumbe (015)",
        "Zombo (016)"
      ]
    },
    {
      region: "Eastern (02)",
      districts: [
        "Bukedea (017)",
        "Budaka (018)",
        "Bududa (019)",
        "Bukwo (020)",
        "Buliisa (021)",
        "Buyende (022)",
        "Iganga (023)",
        "Jinja (024)",
        "Kaberamaido (025)",
        "Kaliro (026)",
        "Kampala (027)",
        "Kamuli (028)",
        "Kapelebyong (029)",
        "Kapchorwa (030)",
        "Kibuku (031)",
        "Kumi (032)",
        "Kween (033)",
        "Mbale (034)",
        "Manafwa (035)",
        "Mayuge (036)",
        "Mityana (037)",
        "Namutumba (038)",
        "Namayingo (039)",
        "Namisindwa (040)",
        "Namutumba (041)",
        "Pallisa (042)",
        "Serere (043)",
        "Sironko (044)",
        "Tororo (045)",
        "Wakiso (046)"
      ]
    },
    {
      region: "Central (03)",
      districts: [
        "Buvuma (047)",
        "Buikwe (048)",
        "Gomba (049)",
        "Kalangala (050)",
        "Kalungu (051)",
        "Kampala (052)",
        "Kayunga (053)",
        "Kiboga (054)",
        "Kyankwanzi (055)",
        "Luwero (056)",
        "Lyantonde (057)",
        "Mityana (058)",
        "Mubende (059)",
        "Mukono (060)",
        "Nakaseke (061)",
        "Nakasongola (062)",
        "Rakai (063)",
        "Sembabule (064)",
        "Wakiso (065)"
      ]
    },
    {
      region: "Western (04)",
      districts: [
        "Buliisa (066)",
        "Bushenyi (067)",
        "Hoima (068)",
        "Ibanda (069)",
        "Isingiro (070)",
        "Jinja (071)",
        "Kabale (072)",
        "Kabarole (073)",
        "Kagadi (074)",
        "Kakumiro (075)",
        "Kampala (076)",
        "Kasese (077)",
        "Kibaale (078)",
        "Kisoro (079)",
        "Kiryandongo (080)",
        "Kyenjojo (081)",
        "Kyegegwa (082)",
        "Kyenjojo (083)",
        "Kyegegwa (084)",
        "Mbarara (085)",
        "Mitooma (086)",
        "Mubende (087)",
        "Ntungamo (088)",
        "Ntoroko (089)",
        "Rubirizi (090)",
        "Rukungiri (091)",
        "Sheema (092)",
        "Sironko (093)",
        "Tororo (094)",
        "Wakiso (095)"
      ]
    }
  ];
  const zambiaProvinces = [
    {
      province: "Western (01)",
      districts: [
        "Kalabo Central (001)",
        "Liuwa (002)",
        "Kaoma Central (003)",
        "Mangango (004)",
        "Luena (005)",
        "Luampa (006)",
        "Lukulu East (007)",
        "Mitete (008)",
        "Mongu Central (009)",
        "Nalikwanda (010)",
        "Mulobezi (011)",
        "Mwandi (012)",
        "Nalolo (013)",
        "Nkeyema (014)",
        "Senanga (015)",
        "Sesheke (016)",
        "Shang'ombo (017)",
        "Sioma (018)",
        "Sikongo (019)"
      ]
    },
    {
      province: "Central (02)",
      districts: [
        "Bwacha (020)",
        "Chisamba (021)",
        "Chitambo (022)",
        "Itezhi-Tezhi (023)",
        "Kabwe Central (024)",
        "Kapiri Mposhi (025)",
        "Katuba (026)",
        "Keembe (027)",
        "Lufubu (028)",
        "Mkushi North (029)",
        "Mkushi South (030)",
        "Muchinga (031)",
        "Mumbwa (032)",
        "Mwembeshi (033)",
        "Nangoma (034)",
        "Serenje (035)"
      ]
    },
    {
      province: "Eastern (03)",
      districts: [
        "Chadiza (036)",
        "Chasefu (037)",
        "Chipangali (038)",
        "Chipata Central (039)",
        "Kapoche (040)",
        "Kasenengwa (041)",
        "Kaumbwe (042)",
        "Luangeni (043)",
        "Lumezi (044)",
        "Lundazi (045)",
        "Malambo (046)",
        "Milanzi (047)",
        "Mkaika (048)",
        "Msanzala (049)",
        "Nyimba (050)",
        "Petauke Central (051)",
        "Sinda (052)",
        "Vubwi (053)"
      ]
    },
    {
      province: "Luapula (04)",
      districts: [
        "Bahati (054)",
        "Bangweulu (055)",
        "Chembe (056)",
        "Chiengi (057)",
        "Chifunabuli (058)",
        "Chipili (059)",
        "Kawambwa (060)",
        "Luapula (061)",
        "Mambilima (062)",
        "Mansa Central (063)",
        "Milenge (064)",
        "Mwansabombwe (065)",
        "Mwense (066)",
        "Nchelenge (067)",
        "Pambashe (068)"
      ]
    },
    {
      province: "Northern (05)",
      districts: [
        "Chilubi (069)",
        "Chimbamilonga (070)",
        "Kaputa (071)",
        "Kasama Central (072)",
        "Lubansenshi (073)",
        "Lukashya (074)",
        "Lunte (075)",
        "Lupososhi (076)",
        "Malole (077)",
        "Mbala (078)",
        "Mporokoso (079)",
        "Mpulungu (080)"
      ]
    },
    {
      province: "North-Western (06)",
      districts: [
        "Senga Hill (081)",
        "Chavuma (082)",
        "Ikeleng'i (083)",
        "Kabompo (084)",
        "Kasempa (085)",
        "Manyinga (086)",
        "Mufumbwe (087)",
        "Mwililunga (088)",
        "Solwezi Central (089)",
        "Solwezi East (090)",
        "Solwezi West (091)",
        "Zambezi East (092)",
        "Zambezi West (093)"
      ]
    },
    {
      province: "Southern (07)",
      districts: [
        "Bweengwa (094)",
        "Chikankata (095)",
        "Choma (096)",
        "Dundumwenzi (097)",
        "Gwembe (098)",
        "Kalomo Central (099)",
        "Katombola (100)",
        "Livingstone (101)",
        "Magoye (102)",
        "Mapatizya (103)",
        "Mazabuka Central (104)",
        "Mbabala (105)",
        "Monze Central (106)",
        "Moomba (107)",
        "Namwala (108)",
        "Pemba (109)",
        "Siavonga (110)",
        "Sinazongwe (111)"
      ]
    },
    {
      province: "Copperbelt (08)",
      districts: [
        "Bwana Mkubwa (112)",
        "Chifubu (113)",
        "Chililabombwe (114)",
        "Chimwemwe (115)",
        "Chingola (116)",
        "Kabushi (117)",
        "Kafulafuta (118)",
        "Kalulushi (119)",
        "Kamfinsa (120)",
        "Kankoyo (121)",
        "Kantanshi (122)",
        "Kwacha (123)",
        "Luanshya (124)",
        "Lufwanyama (125)",
        "Masaiti (126)",
        "Mpongwe (127)",
        "Mufulira (128)",
        "Nchanga (129)",
        "Ndola Central (130)",
        "Nkana (131)",
        "Roan (132)",
        "Wusakile (133)"
      ]
    },
    {
      province: "Lusaka (09)",
      districts: [
        "Chawama (134)",
        "Chilanga (135)",
        "Chirundu (136)",
        "Chongwe (137)",
        "Feira (138)",
        "Kabwata (139)",
        "Kafue (140)",
        "Kanyama (141)",
        "Lusaka Central (142)",
        "Mandevu (143)",
        "Matero (144)",
        "Munali (145)",
        "Rufunsa (146)"
      ]
    },
    {
      province: "Muchinga (10)",
      districts: [
        "Chama North (147)",
        "Chama South (148)",
        "Chinsali (149)",
        "Isoka (150)",
        "Kanchibiya (151)",
        "Mafinga (152)",
        "Mfuwe (153)",
        "Mpika Central (154)",
        "Nakonde (155)",
        "Shiwa Ng'andu (156)"
      ]
    }
  ];
  const zimbabweProvinces = [
    {
      province: "Bulawayo (01)",
      districts: [
        "Bulawayo Central (001)",
        "Bulawayo North (002)",
        "Bulawayo South (003)",
        "Cowdray Park (004)",
        "Emakhandeni–Luveve (005)",
        "Entumbane–Njube (006)",
        "Lobengula–Magwegwe (007)",
        "Mpopoma–Mzilikazi (008)",
        "Nketa (009)",
        "Nkulumane (010)",
        "Pelandaba–Tshabalala (011)",
        "Pumula (012)"
      ]
    },
    {
      province: "Harare (02)",
      districts: [
        "Harare Central (013)",
        "Harare North (Hatcliffe) (014)",
        "Harare South (015)",
        "Churu (016)",
        "Hunyani (017)",
        "Epworth North (018)",
        "Epworth South (019)"
      ]
    },
    {
      province: "Manicaland (03)",
      districts: [
        "Buhera North (020)",
        "Buhera Central (021)",
        "Buhera West (022)",
        "Chimanimani East (023)",
        "Chimanimani West (024)",
        "Chipinge Central (025)",
        "Chipinge East (026)",
        "Chipinge Central (027)",
        "Chipinge East (028)",
        "Chipinge South (029)",
        "Chipinge West (030)",
        "Dangamvura–Chikanga (031)",
        "Headlands (032)",
        "Makoni Central (033)",
        "Makoni North (034)",
        "Makoni South (035)",
        "Makoni West (036)",
        "Musikavanhu (037)",
        "Mutare Central (038)",
        "Mutare North (039)",
        "Mutare South (040)",
        "Mutare West (041)",
        "Mutasa Central (042)",
        "Mutasa North (043)",
        "Mutasa South (044)",
        "Nyanga North (045)",
        "Nyanga South (046)"
      ]
    },
    {
      province: "Mashonaland Central (04)",
      districts: [
        "Bindura North (047)",
        "Bindura South (048)",
        "Guruve North (049)",
        "Guruve South (050)",
        "Mazowe Central (051)",
        "Mazowe North (052)",
        "Mazowe South (053)",
        "Mazowe West (054)",
        "Mbire (055)",
        "Mount Darwin East (056)",
        "Mount Darwin North (057)",
        "Mount Darwin South (058)",
        "Mount Darwin West (059)",
        "Muzarabani North (060)",
        "Muzarabani North (061)",
        "Muzarabani South (062)",
        "Rushinga (063)",
        "Shamva North (064)",
        "Shamva South (065)",
        "Kiwix Server (066)",
        "Pindula (067)"
      ]
    },
    {
      province: "Mashonaland East (05)",
      districts: [
        "Chikomba East (068)",
        "Chikomba West (069)",
        "Goromonzi North (070)",
        "Goromonzi South (071)",
        "Goromonzi West (072)",
        "Maramba–Pfungwe (073)",
        "Marondera Central (074)",
        "Marondera East (075)",
        "Marondera West (076)",
        "Mudzi North (077)",
        "Mudzi South (078)",
        "Mudzi West (079)",
        "Murehwa North (080)",
        "Murehwa South (081)",
        "Murehwa West (082)",
        "Mutoko East (083)",
        "Mutoko North (084)",
        "Mutoko South (085)",
        "Seke (086)",
        "Wedza North (087)",
        "Wedza South (088)",
        "Uzumba (089)"
      ]
    },
    {
      province: "Mashonaland West (06)",
      districts: [
        "Chegutu (090)",
        "Hurungwe (091)",
        "Kadoma (092)",
        "Makonde–Chinhoyi (093)",
        "Zvimba (094)"
      ]
    },
    {
      province: "Masvingo (07)",
      districts: [
        "Bikita East, West (095)",
        "Chiredzi Central (096)",
        "Chiredzi North (097)",
        "Chiredzi South (098)",
        "Chivi North (099)",
        "Chivi South (100)",
        "Gutu North (101)",
        "Gutu South (102)",
        "Masvingo Central (103)",
        "Masvingo North (104)",
        "Masvingo South (105)",
        "Mwenezi North (106)",
        "Mwenezi West (107)",
        "Zaka South (108)"
      ]
    },
    {
      province: "Matabeleland North (08)",
      districts: [
        "Binga (109)",
        "Bubi–Umguza (110)",
        "Gwanda (111)",
        "Hwange East (112)",
        "Lupane–Nkayi (113)",
        "Tsholotsho–Hwange (114)"
      ]
    },
    {
      province: "Matabeleland South (09)",
      districts: [
        "Beitbridge (115)",
        "Bulilima–Mangwe (116)",
        "Gwanda (117)",
        "Insiza (118)",
        "Matobo–Umzingwane (119)"
      ]
    },
    {
      province: "Midlands (10)",
      districts: [
        "Chirumanzu–Kwekwe–Silobela (120)",
        "Gokwe Central (121)",
        "Chireya (122)",
        "Gumunyu (123)",
        "Kana (124)",
        "Mapfungautsi (125)",
        "Nembudziya (126)",
        "Sengwa (127)",
        "Sesami (128)",
        "Gweru Urban (129)",
        "Kwekwe Central (130)",
        "Mberengwa East (131)",
        "Mberengwa Central (132)",
        "Mberengwa West (133)",
        "Mkoba North (134)"
      ]
    }
  ];
  const congodemocraticrepublicProvinces = [
    {
      province: "Bas-Uélé (BU) (01)",
      territories: [
        "Aketi (001)",
        "Ango (002)",
        "Aru (003)",
        "Bambesa (004)",
        "Bondo (005)",
        "Buta (006)",
        "Poko (007)"
      ]
    },
    {
      province: "Équateur (EQ) (02)",
      territories: [
        "Basankusu (008)",
        "Bikoro (009)",
        "Bolomba (010)",
        "Bomongo (011)",
        "Ingende (012)",
        "Lukolela (013)",
        "Makanza (014)",
        "Mongala (015)",
        "Bongandanga (016)",
        "Befale (017)",
        "Boende (018)",
        "Bokungu (019)",
        "Basoko (020)",
        "Bafwasende (021)",
        "Banalia (022)"
      ]
    },
    {
      province: "Haut-Katanga (HK) (03)",
      territories: [
        "Lubumbashi (023)",
        "Likasi (024)",
        "Kambove (025)",
        "Kasenga (026)",
        "Kipushi (027)",
        "Mitwaba (028)",
        "Pweto (029)",
        "Sakania (030)"
      ]
    },
    {
      province: "Haut-Lomami (HL) (04)",
      territories: [
        "Kamina (031)",
        "Bukama (032)",
        "Kabongo (033)",
        "Kaniama (034)",
        "Malemba-Nkulu (035)"
      ]
    },
    {
      province: "Haut-Uélé (HU) (05)",
      territories: [
        "Isiro (036)",
        "Dungu (037)",
        "Faradje (038)",
        "Niangara (039)",
        "Rungu (040)",
        "Wamba (041)",
        "Watsa (042)"
      ]
    },
    {
      province: "Ituri (IT) (06)",
      territories: [
        "Bunia (043)",
        "Aru (044)",
        "Djugu (045)",
        "Irumu (046)",
        "Mahagi (047)",
        "Mambasa (048)"
      ]
    },
    {
      province: "Kasaï (KS) (07)",
      territories: [
        "Luebo (049)",
        "Mweka (050)",
        "Kamonia (051)",
        "Tshikapa (052)"
      ]
    },
    {
      province: "Kasaï-Central (KC) (08)",
      territories: [
        "Demba (053)",
        "Dibaya (054)",
        "Kazumba (055)",
        "Lulua (056)",
        "Kananga (057)"
      ]
    },
    {
      province: "Kasaï-Oriental (KE) (09)",
      territories: [
        "Mbuji-Mayi (058)",
        "Kabeya-Kamwanga (059)",
        "Katanda (060)",
        "Tshilenge (061)"
      ]
    },
    {
      province: "Kinshasa (KN) (10)",
      territories: [
        "Barumbu (062)",
        "Gombe (063)",
        "Kinshasa (064)",
        "Kintambo (065)",
        "Lingwala (066)",
        "Bandalungwa (067)",
        "Kasa-Vubu (068)",
        "Kalamu (069)",
        "Ngiri-Ngiri (070)",
        "Selembao (071)",
        "Bumbu (072)",
        "Makala (073)",
        "Ngaba (074)",
        "Lemba (075)",
        "Matete (076)",
        "Kisenso (077)",
        "Limete (078)",
        "Masina (079)",
        "Kimbanseke (080)",
        "Nsele (081)",
        "Maluku (082)",
        "Ndjili (083)",
        "Mont Ngafula (084)",
        "Ngaliema (085)"
      ]
    },
    {
      province: "Kongo-Central (KC) (11)",
      territories: [
        "Matadi (086)",
        "Boma (087)",
        "Muanda (088)",
        "Songololo (089)",
        "Seke-Banza (090)",
        "Kasangulu (091)",
        "Madimba (092)",
        "Mbanza-Ngungu (093)",
        "Lukula (094)",
        "Tshela (095)"
      ]
    },
    {
      province: "Kwango (KW) (12)",
      territories: [
        "Kenge (096)",
        "Kenge Territory (097)",
        "Kasongo-Lunda (098)",
        "Popokabaka (099)",
        "Feshi (100)",
        "Kahemba (101)"
      ]
    },
    {
      province: "Kwilu (KL) (13)",
      territories: [
        "Bandundu (102)",
        "Bagata (103)",
        "Bulungu (104)",
        "Gungu (105)",
        "Idiofa (106)",
        "Kikwit (107)",
        "Mangai (108)",
        "Masi-Manimba (109)"
      ]
    },
    {
      province: "Lomami (LO) (14)",
      territories: [
        "Kabinda (110)",
        "Lubao (111)",
        "Luilu (112)",
        "Ngandajika (113)"
      ]
    },
    {
      province: "Lualaba (LU) (15)",
      territories: [
        "Kolwezi (114)",
        "Dilolo (115)",
        "Kapanga (116)",
        "Lubudi (117)",
        "Mutshatsha (118)",
        "Sandoa (119)"
      ]
    },
    {
      province: "Mai-Ndombe (MN) (16)",
      territories: [
        "Inongo (120)",
        "Kiri (121)",
        "Kutu (122)",
        "Kwamouth (123)",
        "Bolobo (124)",
        "Mushie (125)",
        "Yumbi (126)"
      ]
    },
    {
      province: "Maniema (MA) (17)",
      territories: [
        "Kindu (127)",
        "Kabambare (128)",
        "Kunda (129)",
        "Pangi (130)",
        "Kailo (131)"
      ]
    },
    {
      province: "Mongala (MO) (18)",
      territories: [
        "Goma (132)",
        "Beni (133)",
        "Butembo (134)",
        "Lubero (135)",
        "Masisi (136)",
        "Nyiragongo (137)",
        "Rutshuru (138)",
        "Walikale (139)"
      ]
    },
    {
      province: "Nord-Kivu (NK) (19)",
      territories: [
        "Goma (140)",
        "Beni (141)",
        "Butembo (142)",
        "Lubero (143)",
        "Masisi (144)",
        "Nyiragongo (145)",
        "Rutshuru (146)",
        "Walikale (147)"
      ]
    },
    {
      province: "Nord-Ubangi (NU) (20)",
      territories: [
        "Gbadolite (148)",
        "Bosobolo (149)",
        "Businga (150)",
        "Mobayi-Mbongo (151)",
        "Yakoma (152)"
      ]
    },
    {
      province: "Sankuru (SA) (21)",
      territories: [
        "Lusambo (153)",
        "Katako-Kombe (154)",
        "Kole (155)",
        "Lomela (156)",
        "Lubefu (157)",
        "Tshikapa (158)"
      ]
    },
    {
      province: "Sud-Kivu (SK) (22)",
      territories: [
        "Bukavu (159)",
        "Uvira (160)",
        "Fizi (161)",
        "Mwenga (162)",
        "Shabunda (163)",
        "Walungu (164)",
        "Kabare (165)"
      ]
    },
    {
      province: "Sud-Ubangi (SU) (23)",
      territories: [
        "Gemena (166)",
        "Budjala (167)",
        "Libenge (168)",
        "Zongo (169)"
      ]
    },
    {
      province: "Tanganyika (TA) (24)",
      territories: [
        "Kalemie (170)",
        "Kabalo (171)",
        "Kongolo (172)",
        "Moba (173)",
        "Nyunzu (174)",
        "Manono (175)"
      ]
    },
    {
      province: "Tshopo (TS) (25)",
      territories: [
        "Kisangani (176)",
        "Bafwasende (177)",
        "Banalia (178)",
        "Basoko (179)",
        "Isangi (180)",
        "Opala (181)",
        "Ubundu (182)"
      ]
    },
    {
      province: "Tshuapa (TP) (26)",
      territories: [
        "Boende (183)",
        "Befale (184)",
        "Bokungu (185)",
        "Djolu (186)",
        "Ikela (187)"
      ]
    }
  ];
  const cotedivorie = [
    {
      region: "Abidjan (District Autonome d'Abidjan) (AB) (01)",
      districts: [
        "Abidjan (001)"
      ]
    },
    {
      region: "Yamoussoukro (District Autonome de Yamoussoukro) (02)",
      districts: [
        "Yamoussoukro (002)"
      ]
    },
    {
      region: "Bas-Sassandra (BS) (03)",
      districts: [
        "San-Pédro (003)",
        "Nawa (004)",
        "Gbôklé (005)"
      ]
    },
    {
      region: "Comoé (CM) (04)",
      districts: [
        "Sud-Comoé (006)",
        "Indénié-Djuablin (007)"
      ]
    },
    {
      region: "Denguélé (DG) (05)",
      districts: [
        "Denguélé (008)",
        "Folon (009)",
        "Kabadougou (010)"
      ]
    },
    {
      region: "Gôh-Djiboua (GD) (06)",
      districts: [
        "Gôh (011)",
        "Lôh-Djiboua (012)"
      ]
    },
    {
      region: "Lacs (LC) (07)",
      districts: [
        "Bélier (013)",
        "Iffou (014)",
        "Moronou (015)",
        "N'Zi (016)",
        "Grands-Ponts (018)",
        "La Mé (019)"
      ]
    },
    {
      region: "Lagunes (LG) (08)",
      districts: [
        "Agnéby-Tiassa (017)"
      ]
    },
    {
      region: "Montagnes (MT) (09)",
      districts: [
        "Cavally (020)",
        "Guémon (021)",
        "Tonkpi (022)"
      ]
    },
    {
      region: "Sassandra-Marahoué (SM) (10)",
      districts: [
        "Haut-Sassandra (023)",
        "Marahoué (024)"
      ]
    },
    {
      region: "Savanes (SV) (11)",
      districts: [
        "Bagoué (025)",
        "Poro (026)",
        "Tchologo (027)"
      ]
    },
    {
      region: "Vallée du Bandama (VB) (12)",
      districts: [
        "Gbêkê (028)",
        "Hambol (029)"
      ]
    },
    {
      region: "Woroba (WO) (13)",
      districts: [
        "Bafing (030)",
        "Béré (031)",
        "Worodougou (032)"
      ]
    },
    {
      region: "Zanzan (ZZ) (14)",
      districts: [
        "Bounkani (033)",
        "Gontougo (034)"
      ]
    }
  ];
  // Organization handlers

  const handleConstituencySelect = (constituency) => {
    setValue('constituency', constituency); // Set form value
    setSelectedConstituency(constituency);
    toggleConstituencyModal();
  };
  const handleOrgConstituencySelect = (constituency) => {
    setValue('orgConstituency', constituency); // Set form value
    setOrgConstituency(constituency);
    toggleOrgConstituencyModal();
  };
  // Toggle functions
  // const toggleProvinceModal = () => setProvinceModalVisible(!isProvinceModalVisible);
  // const toggleConstituencyModal = () => setConstituencyModalVisible(!isConstituencyModalVisible);
  // const toggleOrgProvinceModal = () => setOrgProvinceModalVisible(!isOrgProvinceModalVisible);
  // const toggleOrgConstituencyModal = () => setOrgConstituencyModalVisible(!isOrgConstituencyModalVisible);
  const toggleProvinceModal = () => setProvinceModalVisible(!isProvinceModalVisible);
  // const toggleConstituencyModal = () => setConstituencyModalVisible(!isConstituencyModalVisible);
  const toggleOrgProvinceModal = () => {
    if (orgCountry) {
      const provinces = getProvincesForCountry(orgCountry);
      setCurrentConstituencies(provinces); // Set provinces instead of constituencies
    }
    setOrgProvinceModalVisible(!isOrgProvinceModalVisible);
  };
  // const toggleOrgConstituencyModal = () => setOrgConstituencyModalVisible(!isOrgConstituencyModalVisible);
  // const toggleCountryModal = () => setCountryModalVisible(!isCountryModalVisible);
  // const toggleOrgCountryModal = () => setOrgCountryModalVisible(!isOrgCountryModalVisible);
  // States for Modal and Country Data
  const [modalVisible, setModalVisible] = useState(false);
  const [countryList, setCountryList] = useState([]); // Sample country data
  const [currentCategory, setCurrentCategory] = useState("");
  const [currentOptions, setCurrentOptions] = useState([]);
  const [countrySelectionFor, setCountrySelectionFor] = useState(""); // Track if it's for Farmer or Organization

  // Sample country data
  useEffect(() => {
    const countries = [
      "South Africa",
      "Kenya",
      "Nigeria",
      "Uganda",
      "Zimbabwe",
    ];
    setCountryList(countries);
  }, []);

  // Handle country selection for Farmer
  const handleSelectFarmerCountry = (country) => {
    setSelectedCountry(country); // Update Farmer country
    setModalVisible(false); // Close the modal after selection
  };

  // Handle country selection for Organization
  const handleSelectOrgCountry = (country) => {
    setOrgCountry(country); // Update Organization country
    setModalVisible(false); // Close the modal after selection
  };

  // Open the modal for selecting Farmer's country
  const handleNavigateToFarmerCountrySelection = () => {
    setCountrySelectionFor("Farmer");
    setCurrentCategory("Country");
    setCurrentOptions(countryList);
    setModalVisible(true); // Open the country selection modal for Farmer
  };

  // Open the modal for selecting Organization's country
  const handleNavigateToOrgCountrySelection = () => {
    setCountrySelectionFor("Organization");
    setCurrentCategory("Country");
    setCurrentOptions(countryList);
    setModalVisible(true); // Open the country selection modal for Organization
  };

  // Handle category selection
  const handleSelectCategory = (categoryKey, options) => {
    setCurrentCategory(categoryKey);
    setCurrentOptions(options);
    setModalVisible(true); // Open the category selection modal
  };

  // Handle option selection from modal
  const handleOptionSelect = (selectedOption) => {
    setSelectedOptions((prevOptions) => ({
      ...prevOptions,
      [currentCategory]: selectedOption,
    }));
    setModalVisible(false); // Close the modal after selection
  };

  const [isIndividualSelected, setisIndividualSelected] = useState(true);
  const [isOrganizationSelected, setIsOrganizationSelected] = useState(false);

  // Toggle Farmer Radio Button
  const toggleIndividualRadioButton = () => {
    setisIndividualSelected(true);
    setIsOrganizationSelected(false);
    setGeneratedId("MH------------I");
  };
  

  // Toggle Organization Radio Button
  const toggleOrganizationRadioButton = () => {
    setisIndividualSelected(false);
    setIsOrganizationSelected(true);
    setGeneratedId("MH------------O");
  };
  // Modal states
  const [isCountryModalVisible, setCountryModalVisible] = useState(false);
  const [isOrgCountryModalVisible, setOrgCountryModalVisible] = useState(false);

  const [isIndustryModalVisible, setIndustryModalVisible] = useState(false);
  const farmerIndustries = [
    "Smallholder farms (SMF)",
    "Agro-processing (AGP)",
    "Agri-input suppliers (AGI)",
    "Horticulture businesses (HOB)",
    "Poultry Farming (POF)",
    "Fish Farming (FIF)",
    "Agri-tech startups (AGS)",
    "Carpentry (CAS) (furniture, roofing, doors, cabinetry)",
    "Masonry (MAS) (bricklaying, plastering, concrete work)",
    "Painting (PAS) (indoor and outdoor)",
    "Tiling (TIS) (floor and wall tile installation)",
    "Electrical work (ELS) (wiring, lighting, repairs)",
    "Plumbing (PLS) (pipes, taps, toilets, water systems)",
    "Welding (WES) (gates, windows, steel structures)",
    "Roofing (ROS) (installation and repair)",
    "House cleaning (HOS)",
    "Laundry and ironing (LIS)",
    "Gardening and landscaping (GLS)",
    "Waste removal / rubbish collection (WRS)",
    "Pest control (PCS)",
    "Water delivery (WDS)",
    "Domestic help / maid services (DMS)",
    "Fashion design (TAS) (custom outfits)",
    "Uniform making (UMS) (school, corporate, traditional)",
    "Embroidery and monogramming (EMS)",
    "Shoe repair (SRS) (cobbler services)",
    "Clothing dyeing and repair (CDS)",
    "Hairdressing / salons (HSS)",
    "Barber services (BAS)",
    "Braiding and weaving (BWS)",
    "Nail care (NCS) (manicures and pedicures)",
    "Skincare treatments (MSS) (facials, exfoliation)",
    "Traditional beauty services (MTS) (herbal scrubs, etc.)",
    "Motorcycle taxi (MTS) (boda boda, okada)",
    "Minibus and shared taxi services (MSS)",
    "Goods and package delivery (GPS)",
    "Car hire / rental (CLS)",
    "Tuk tuk and rickshaw transport (TRS)",
    "Bicycle delivery services (BDS)",
    "Phone and gadget repairs (PRS)",
    "TV and radio repair (TRS)",
    "Refrigerator and appliance repair (RAS)",
    "Shoe and bag repair (SBS) (cobbler)",
    "Watch repair (WRS)",
    "Generator servicing (GSS)",
    "Sewing machine repairs (SMS)",
    "Bicycle and motorbike repair (BMS)",
    "Vehicle mechanics and servicing (VMS)",
    "Event catering (ECS)",
    "Street food vending (SFS)",
    "Home-cooked meal delivery (HMS)",
    "Cakes and baking services (CBS)",
    "Snack and juice preparation (SJS)",
    "Restaurant meal deliveries (RMS)",
    "Private tutoring (PTS) (academic subjects)",
    "Vocational skills training (VTS) (tailoring, carpentry, etc.)",
    "Language classes (LCS)",
    "Driving school instruction (DSS)",
    "ICT and digital literacy training (ITS)",
    "Graphic design and printing (GPS)",
    "Business registration services (BRS)",
    "Document typing and CV writing (DWS)",
    "Mobile money services (MMS) (M-Pesa, MTN MoMo)",
    "Bookkeeping and tax support (BKS)",
    "Legal aid and consulting (TLS)",
    "Herbal medicine consultations (HMS)",
    "Home nursing / caregiver services (HNS)",
    "Fitness and personal training (FPS)",
    "Community health outreach (CHS)",
    "Pharmacy and first aid services (PFS)",
    "Solar panel installation (SPS)",
    "Water tank installation (WIS)",
    "Borehole drilling (BDS)",
    "Charcoal and firewood delivery (CFS)",
    "Recycling and scrap collection (RSS)",
    "Composting services (CSS)",
    "Fintech (FIT)",
    "Healthtech (HET)",
    "Edtech (EDT)",
    "Software and app development (SAD)",
    "E-commerce and logistics tech (ECL)",
    "Small shops (dukas/spazas) (SDS)",
    "Market vendors (MAV)",
    "Wholesalers and distributors (WHD)",
    "Online retail platforms (ORP)"
  ];
  const industries = [
    "Smallholder farms (SMF)",
    "Agro-processing (AGP)",
    "Agri-input suppliers (AGI)",
    "Horticulture businesses (HOB)",
    "Poultry Farming (POF)",
    "Fish Framing (FIF)",
    "Agri-tech startups (AGS)",
    "Carpentry (CAS) (furniture, roofing, doors, cabinetry)",
    "Masonry (MAS) (bricklaying, plastering, concrete work)",
    "Painting (PAS) (indoor and outdoor)",
    "Tiling (TIS) (floor and wall tile installation)",
    "Electrical work (ELS) (wiring, lighting, repairs)",
    "Plumbing (PLS) (pipes, taps, toilets, water systems)",
    "Welding (WES) (gates, windows, steel structures)",
    "Roofing (ROS) (installation and repair)",
    "House cleaning (HOS)",
    "Laundry and ironing (LIS)",
    "Gardening and landscaping (GLS)",
    "Waste removal / rubbish collection (WRS)",
    "Pest control (PCS)",
    "Water delivery (WDS)",
    "Domestic help / maid services (DMS)",
    "Fashion design (TAS) (custom outfits)",
    "Uniform making (UMS) (school, corporate, traditional)",
    "Embroidery and monogramming (EMS)",
    "Shoe repair (SRS) (cobbler services)",
    "Clothing dyeing and repair (CDS)",
    "Hairdressing / salons (HSS)",
    "Barber services (BAS)",
    "Braiding and weaving (BWS)",
    "Nail care (NCS) (manicures and pedicures)",
    "Skincare treatments (MSS) (facials, exfoliation)",
    "Traditional beauty services (MTS) (herbal scrubs, etc.)",
    "Motorcycle taxi (MTS) (boda boda, okada)",
    "Minibus and shared taxi services (MSS)",
    "Goods and package delivery (GPS)",
    "Car hire / rental (CLS)",
    "Tuk tuk and rickshaw transport (TRS)",
    "Bicycle delivery services (BDS)",
    "Phone and gadget repairs (PRS)",
    "TV and radio repair (TRS)",
    "Refrigerator and appliance repair (RAS)",
    "Shoe and bag repair (SBS) (cobbler)",
    "Watch repair (WRS)",
    "Generator servicing (GSS)",
    "Sewing machine repairs (SMS)",
    "Bicycle and motorbike repair (BMS)",
    "Vehicle mechanics and servicing (VMS)",
    "Event catering (ECS)",
    "Street food vending (SFS)",
    "Home-cooked meal delivery (HMS)",
    "Cakes and baking services (CBS)",
    "Snack and juice preparation (SJS)",
    "Restaurant meal deliveries (RMS)",
    "Private tutoring (PTS) (academic subjects)",
    "Vocational skills training (VTS) (tailoring, carpentry, etc.)",
    "Language classes (LCS)",
    "Driving school instruction (DSS)",
    "ICT and digital literacy training (ITS)",
    "Graphic design and printing (GPS)",
    "Business registration services (BRS)",
    "Document typing and CV writing (DWS)",
    "Mobile money services (MMS) (M-Pesa, MTN MoMo)",
    "Bookkeeping and tax support (BKS)",
    "Legal aid and consulting (TLS)",
    "Herbal medicine consultations (HMS)",
    "Home nursing / caregiver services (HNS)",
    "Fitness and personal training (FPS)",
    "Community health outreach (CHS)",
    "Pharmacy and first aid services (PFS)",
    "Solar panel installation (SPS)",
    "Water tank installation (WIS)",
    "Borehole drilling (BDS)",
    "Charcoal and firewood delivery (CFS)",
    "Recycling and scrap collection (RSS)",
    "Composting services (CSS)",
    "Fintech (FIT)",
    "Healthtech (HET)",
    "Edtech (EDT)",
    "Software and app development (SAD)",
    "E-commerce and logistics tech (ECL)",
    "Small shops (dukas/spazas) (SDS)",
    "Market vendors (MAV)",
    "Wholesalers and distributors (WHD)",
    "Online retail platforms (ORP)"
  ];
  const organizationIndustries = industries; // Original list remains for organizations

  
  const toggleIndustryModal = () => setIndustryModalVisible(!isIndustryModalVisible);
    // Handle Industry Selection
    const handleIndustrySelect = (industry) => {
      setValue('industry', industry);
      if (isIndividualSelected) {
        setIndividualData(prev => ({...prev, industry}));
      } else {
        setOrganizationData(prev => ({...prev, industry}));
      }
      toggleIndustryModal();
    };
    
    // Render Industry Modal
  // Render industry modal with appropriate list
   // Render industry modal with role-specific title
   const renderIndustryModal = () => (
    <Modal visible={isIndustryModalVisible} transparent={true} animationType="slide">
      <View className="flex-1 justify-center items-center bg-black/60">
        <View className="p-5 rounded-lg w-4/5 relative mt-10 mb-20">
          <TouchableOpacity onPress={toggleIndustryModal} className="absolute top-3 right-3">
            <MaterialIcons name="close" size={26} color="#fff" />
          </TouchableOpacity>
          <Text className="text-[20px] mt-2 mb-2 text-white font-Interbold">
            {isIndividualSelected ? "Select Industry" : "Select Industry"}
          </Text>
          <FlatList
            data={isIndividualSelected ? farmerIndustries : organizationIndustries}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
    onPress={() => handleIndustrySelect(item)}
    className="p-3"
    style={{ backgroundColor: "#FFFFFF", padding: 13, marginBottom: 10, borderRadius: 7 }}
  >
    <View className="flex-row items-center space-x-2">
      <Text className="text-base text-black font-Inmedium">{item}</Text>
      {(isIndividualSelected && individualData.industry === item) ||
      (isOrganizationSelected && organizationData.industry === item) ? (
        <Ionicons name="checkmark-circle" size={24} color="#03897B" style={{ marginLeft: 'auto' }} />
      ) : null}
    </View>
  </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );

  
  const countries = [
    "Angola (AO) 244",
    "Botswana (BW) 267",
    "Burundi (BI) 257",
    "Cameroon (CM) 237",
    "Congo Democratic Republic (DRC) 243",
    "Cote-divorie (CI)  225",
    "Eswatini / Swaziland (SZ) 268",
    "Ethiopia (ET) 251",
    "Ghana (GH) 233",
    "Kenya (KE) 254",
    "Lesotho (LS) 266",
    "Malawi (MW) 265",
    "Mozambique (MZ) 258",
    "Namibia (NA) 264",
    "Nigeria (NG) 224",
    "Rwanda (RW)  250",
    "Senegal (SN) 221",
    "Sierra Leone (SL) 232",
    "Somalia (SO) 252",
    "South Africa (ZA) 27",
    "Sudan ((SS) 249",
    "South Sudan ((SS) 211",
    "Tanzania (TZ) 255",
    "Uganda (UG) 256",
    "Zambia (ZM) 260",
    "Zimbabwe (ZW) 263",

  ]; // Add more countries as needed
  const toggleCountryModal = () =>
    setCountryModalVisible(!isCountryModalVisible);
  const toggleOrgCountryModal = () =>
    setOrgCountryModalVisible(!isOrgCountryModalVisible);
  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setSelectedProvince(""); // Reset province
    setSelectedConstituency(""); // Reset constituency
    setValue("country", country);
   
    // Update phone number validation
    const cleanCountry = extractCountryName(country);
    const code = countryCodes[cleanCountry] || "+254";
    setCountryModalVisible(false); // Close modal directly
  };


  const handleOrgCountrySelect = (country) => {
    setOrgCountry(country);
    setOrgProvince(""); // Reset province
    setOrgConstituency(""); // Reset constituency
   
    setValue("orgCountry", country); // Update form value (if using react-hook-form)

    // Optionally extract country name and code (for validation or display)
    const cleanCountry = extractCountryName(country);
    const code = countryCodes[cleanCountry] || "+254";

    toggleOrgCountryModal(); // Close the modal
  };

  const [selectedOption, setSelectedOption] = useState(null);
  const handleSelect = (value) => {
    setSelectedOption(value);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (data) => {
    if (isSubmitting) return; // Prevent multiple submissions
    setIsSubmitting(true); // Disable button

    const payload = {
      ...data,
      name: data.name,
      sur_name: data.surName,
      email: data.email,
      country: getNamePart(selectedCountry) || "South Africa",
      phone: data.phone,
      password: data.password,
      stock_type: selectedOption || "Crop",
      is_org: isOrganizationSelected,
      org_name: isOrganizationSelected ? data.orgName : null,
      org_country: isOrganizationSelected ? getNamePart(orgCountry) : null,
      org_phone: isOrganizationSelected ? data.orgPhone : null,
      org_password: isOrganizationSelected ? data.orgPassword : null,
      org_email: isOrganizationSelected ? data.orgEmail : null,
      service_provider: isOrganizationSelected ? selectedOptions.serviceProvider : null,
      offtake_partner: isOrganizationSelected ? selectedOptions.offtakePartner : null,
      input_supplier: isOrganizationSelected ? selectedOptions.inputSupplier : null,
      development_partner: isOrganizationSelected ? selectedOptions.developmentPartner : null,
      education: isOrganizationSelected ? selectedOptions.education : null,
      institude: isOrganizationSelected ? selectedOptions.institution : null,
      community: isOrganizationSelected ? selectedOptions.community : null,
      invester: isOrganizationSelected ? selectedOptions.investor : null,
      province: selectedProvince ? getNamePart(selectedProvince) : null,
      constituency: selectedConstituency ? getNamePart(selectedConstituency) : null,
      org_province: orgProvince ? getNamePart(orgProvince) : null,
      org_constituency: orgConstituency ? getNamePart(orgConstituency) : null,
    };

    try {
      await Authentication.signUp(payload).then((res) => {
        // Store user data temporarily instead of logging in
        dispatch(setPendingUser(res[2].user)); // Use the new action
        Alert.alert("Success", "Account created! Verify your email.");
        router.push("/registration");
      });
    } catch (error) {
      // Extract error information
      const errorResponse = error.response?.data;
      const errorMessage = errorResponse?.message || "An unexpected error occurred.";
      const errorDetails = errorResponse?.errors;

      // Build a user-friendly message
      let userMessage = errorMessage;

      if (errorDetails) {
        if (typeof errorDetails === "object") {
          userMessage += `\n${Object.entries(errorDetails)
            .map(([key, value]) => `- ${key}: ${value}`)
            .join("\n")}`;
        } else if (Array.isArray(errorDetails)) {
          userMessage += `\n${errorDetails.map((detail) => `- ${detail}`).join("\n")}`;
        }
      }
      const errorData = error.response?.data?.error;
      if (errorData) {
        // Get the first error message from any field
        const errorMessage = Object.values(errorData)[0][0];
        Alert.alert("Sign Up Failed", errorMessage);
      } else {
        // Fallback error message if the error structure is different
        Alert.alert("Sign Up Failed", "Account Already Exists");
      }


    } finally {
      setIsSubmitting(false); // Re-enable button
    }
  };

  const FloatingLabelInput = React.memo(({
    labelText,
    value,
    onChangeText,
    placeholder,
    secureTextEntry,
    isPasswordField = false,
    ...props
  }) => {
    const [isFocused, setIsFocused] = useState(false);
    const inputAnimation = useRef(new Animated.Value(value ? 1 : 0)).current;
    const borderAnimation = useRef(new Animated.Value(0)).current;
    const [isPasswordVisible, setIsPasswordVisible] = useState(false); // State for visibility toggle
    const togglePasswordVisibility = () => {
      setIsPasswordVisible(!isPasswordVisible);
    };
    const handleFocus = () => {
      setIsFocused(true);
      Animated.parallel([
        Animated.timing(inputAnimation, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.exp),
          useNativeDriver: false,
        }),

      ]).start();
    };

    const handleBlur = () => {
      if (!value) {
        setIsFocused(false);
        Animated.parallel([
          Animated.timing(inputAnimation, {
            toValue: 0,
            duration: 500,
            easing: Easing.out(Easing.exp),
            useNativeDriver: false,
          }),

        ]).start();
      }
    };

    const handleChangeText = (inputText) => {
      onChangeText(inputText);
      if (inputText) {
        setIsFocused(true);
      } else {
        setIsFocused(false);
      }
    };

    const animatedLabelStyle = {
      top: inputAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [16, 0],
      }),
      fontSize: inputAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [16, 12],
      }),
      color: inputAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: ["black", "black"],
      }),
      transform: [
        {
          translateY: inputAnimation.interpolate({
            inputRange: [0, 1],
            outputRange: [2, 6],
          }),
        },
      ],
    };



    return (
      <Animated.View style={[styles.container]}>
        <Animated.Text style={[styles.label, animatedLabelStyle]}>
          {labelText}
        </Animated.Text>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={handleChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          secureTextEntry={isPasswordField && !isPasswordVisible} // Toggle visibility
          placeholderTextColor="gray"
          className="font-Interbold"
          {...props}
        />
        {isPasswordField && (
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            style={{ position: 'absolute', right: 15, top: 15 }} // Position eye icon
          >
            <Ionicons
              name={isPasswordVisible ? "eye-off" : "eye"}
              size={24}
              color="black"
            />
          </TouchableOpacity>
        )}
      </Animated.View>
    );
  });





  return (
    <>
      <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={{ flex: 1 }}
  >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        
        className="bg-white flex-1 px-4 py-50"
      >

        <View className='flex-row w-full justify-between items-center mt-12 mb-2'>
          {/* Welcome Message */}
          <Text className="text-black text-[20px] font-Interbold  ">
            Create an account.
          </Text>
          <Image
            source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1754746601/MyHustleApp_Primary_Logo_upi120.png' }}
            className="w-[130px] h-[33px]"
            resizeMode="contain"
          />
        </View>
            {/* NEW: Side by side radio buttons */}
            <View className="flex-row justify-between mb-5 mt-1">
          {/* Individual Radio Button */}
          <View className="flex-row items-center space-x-2">
            <TouchableOpacity
              className={`w-6 h-6 border-2 rounded-full flex items-center justify-center ${isIndividualSelected
                ? "bg-white border-black"
                : "bg-white border-black"
                }`}
              onPress={toggleIndividualRadioButton}
            >
              {isIndividualSelected && <View className="w-4 h-4 rounded-full bg-[#102640]" />}
            </TouchableOpacity>
            <Text className="text-black text-lg font-Interbold">Individual</Text>
          </View>
          
          {/* Organization Radio Button */}
          <View className="flex-row items-center space-x-2">
            <TouchableOpacity
              className={`w-6 h-6 border-2 rounded-full flex items-center justify-center ${isOrganizationSelected
                ? "bg-white border-black"
                : "bg-white border-black"
                }`}
              onPress={toggleOrganizationRadioButton}
            >
              {isOrganizationSelected && <View className="w-4 h-4 rounded-full bg-[#102640]" />}
            </TouchableOpacity>
            <Text className="text-black text-lg font-Interbold">Organization</Text>
          </View>
        </View>
        {/* Display generated ID */}

        {isIndividualSelected && (
          <View>
            {/* ... (individual form fields remain the same) ... */}
            <Text className="font-Inmedium text-[16px] text-center mb-2">
           <Text className="font-Interbold text-[16px]">For Individuals -</Text> Complete user details and sign up
            </Text>
            <View>
            <View className="flex-row justify-between">
              <View className="w-1/2 pr-2">
                <Controller
                  control={control}
                  name="name"
                  rules={{ required: "Name is required" }}
                  render={({ field: { onChange, value } }) => (
                    <FloatingLabelInput
                      labelText="Name"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />
                {errors.name && (
                  <Text className="text-black font-Interbold">{errors.name.message}</Text>
                )}
              </View>

              <View className="w-1/2 pr-2">
                <Controller
                  control={control}
                  name="surName"
                  rules={{ required: "Surname is required" }}
                  render={({ field: { onChange, value } }) => (
                    <FloatingLabelInput
                      labelText="Surname"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />
                {errors.name && (
                  <Text className="text-black font-Interbold">{errors.surName.message}</Text>
                )}
              </View>
            </View>

            <TouchableOpacity
              style={{
                backgroundColor: "#F3F5F5",
                padding: 13,
                marginBottom: 10,
                borderRadius: 7,
              }}
              className="flex-row items-center justify-between p-3 w-full"
              onPress={toggleCountryModal}
            >
              <Text className="text-black font-Inmedium">
                {selectedCountry && (
                  <Text className="font-Interbold">Country{"\n"}</Text>
                )}
                {selectedCountry || "Country"}

              </Text>
              <MaterialIcons name="arrow-drop-down" size={28} color="black" />
            </TouchableOpacity>
            {/* Province */}
            {selectedCountry && getProvincesForCountry(selectedCountry).length > 0 && (
              <TouchableOpacity
                onPress={toggleProvinceModal}
                style={{
                  backgroundColor: "#F3F5F5",
                  padding: 13,
                  marginBottom: 10,
                  borderRadius: 7,
                }}
                className="flex-row items-center justify-between w-full"
              >
                <View className="flex-row items-center">

                  <Text className="text-black font-Inmedium">
                    {selectedProvince && <Text className="font-Interbold">Province{"\n"}</Text>}
                    {selectedProvince || "Province"}
                  </Text>
                </View>
                <MaterialIcons name="arrow-drop-down" size={28} color="black" />
              </TouchableOpacity>
            )}




            {/* Constituency */}
            {selectedProvince && getConstituenciesForProvince(selectedCountry, selectedProvince).length > 0 && (
              <TouchableOpacity
                onPress={toggleConstituencyModal}
                style={{
                  backgroundColor: "#F3F5F5",
                  padding: 13,
                  marginBottom: 10,
                  borderRadius: 7,
                }}
                className="flex-row items-center justify-between w-full"
              >
                <View className="flex-row items-center">

                  <Text className="text-black font-Inmedium">
                    {selectedConstituency && <Text className="font-Interbold">Constituency{"\n"}</Text>}
                    {selectedConstituency || "Constituency"}
                  </Text>
                </View>
                <MaterialIcons name="arrow-drop-down" size={28} color="black" />
              </TouchableOpacity>
            )}

            {/* Province Modal */}
            {/* Organization Province Modal */}
            {renderProvinceModal(isProvinceModalVisible, toggleProvinceModal, selectedCountry, handleProvinceSelect)}
            {renderProvinceModal(isOrgProvinceModalVisible, toggleOrgProvinceModal, orgCountry, handleOrgProvinceSelect)}

            {renderConstituencyModal(isConstituencyModalVisible, toggleConstituencyModal, handleConstituencySelect)}
            {renderConstituencyModal(isOrgConstituencyModalVisible, toggleOrgConstituencyModal, handleOrgConstituencySelect)}
            {/* Modal for Country Selection */}
            <Modal
              visible={isCountryModalVisible}
              transparent={true}
              animationType="slide"
            >
              <View className="flex-1 justify-center items-center bg-black/60">
                <View className=" p-5 rounded-lg w-4/5 relative mt-10 mb-20">
                  {/* Close Icon */}
                  <TouchableOpacity
                    onPress={toggleCountryModal}
                    className="absolute top-3 right-3"
                  >
                    <MaterialIcons name="close" size={26} color="#fff" />
                  </TouchableOpacity>

                  <Text className="text-[20px] mt-2 mb-2 text-white font-Interbold">
                    Country
                  </Text>

                  <FlatList
                    data={countries}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        onPress={() => handleCountrySelect(item)}
                        className="p-3"
                        style={{
                          backgroundColor: "#FFFFFF",
                          padding: 13,
                          marginBottom: 10,
                          borderRadius: 7,
                        }}
                      >
                        <View className="flex-row items-center space-x-2">
                          {/* Location Icon */}
                          <Image
                            source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1737215476/location_x1ptxu.png' }}
                            className="w-4 h-4"
                            resizeMode="contain"
                          />
                          <Text className="text-base text-black text-[16px] font-Inmedium">{item}</Text>
                        </View>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </View>
            </Modal>
            <View className="mb-4">
        
            <TouchableOpacity
  onPress={toggleIndustryModal}
  style={{
    backgroundColor: "#F3F5F5",
    padding: 13,
    borderRadius: 7,
  }}
  className="flex-row items-center justify-between w-full"
>
  <Text className="text-black font-Inmedium">
    {individualData.industry && (
      <Text className="font-Interbold">Type of Industry{"\n"}</Text>
    )}
    {individualData.industry || "Type of Industry"}
  </Text>
  <MaterialIcons name="arrow-drop-down" size={28} color="black" />
</TouchableOpacity>

          </View>
          <PhoneNumberInput 
    control={control} 
    selectedCountry={isIndividualSelected ? watch('country') : watch('orgCountry')} 
    name={isIndividualSelected ? "phone" : "orgPhone"}
    // Remove onPhoneChange prop
  />
            {errors.phone && (
              <Text className="text-black font-Interbold">{errors.phone.message}</Text>
            )}

           {/* Email */}
           <Controller
            control={control}
            name="email"
            rules={{ 
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format"
              }
            }}
            render={({ field: { onChange, value } }) => (
              <View className="mb-2 bg-[#F3F5F5] p-3 rounded-lg">
                <TextInput
                  placeholder="Email"
                  placeholderTextColor={"black"}
                  value={value}
                  onChangeText={onChange}
                  keyboardType="email-address"
                  className="font-Interbold text-[12px] text-base py-2"
                />
              </View>
            )}
          />
            {errors.email && (
              <Text className="text-black font-Interbold">{errors.email.message}</Text>
            )}

            {/* Password Field */}
            <Controller
              control={control}
              name="password"
              rules={{ required: "Password is required" }}
              render={({ field: { onChange, value } }) => (
                <FloatingLabelInput
                  labelText="Password"
                  value={value}
                  onChangeText={onChange}
                  secureTextEntry
                  isPasswordField={true} // Enable eye icon toggle
                />
              )}
            />
            {errors.password && (
              <Text className="text-black font-Interbold">{errors.password.message}</Text>
            )}

            <View
              style={{
                borderBottomWidth: 5,
                borderBottomColor: "black",
                marginVertical: 10,
                marginTop: "7",
                marginBottom: "-6",
              }}
            ></View>
          </View>
    

            
            {/* ... (rest of individual form) ... */}
          </View>
        )}
             {isOrganizationSelected && (
          <View>
                    <>
            <Controller
              control={control}
              name="orgName"
              rules={{ required: "Organization name is required" }}
              render={({ field: { onChange, value } }) => (
                <FloatingLabelInput
                  labelText="Insert Name"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            {errors.orgName && (
              <Text className="text-black font-Interbold">{errors.orgName.message}</Text>
            )}

            <TouchableOpacity
              style={{
                backgroundColor: "#F3F5F5",
                padding: 13,
                marginBottom: 10,
                borderRadius: 7,
              }}
              className="flex-row items-center justify-between p-3 w-full"
              onPress={toggleOrgCountryModal}
            >
              <Text className="text-black font-Inmedium">
                {orgCountry && (
                  <Text className="font-Interbold">Country{"\n"}</Text>
                )}
                {orgCountry || "Country"}

              </Text>
              <MaterialIcons name="arrow-drop-down" size={28} color="black" />
            </TouchableOpacity>
            {/* Organization Province Field */}
            {orgCountry && (
                    <View className="mb-4">

<TouchableOpacity
  onPress={toggleOrgProvinceModal}
  style={{
    backgroundColor: "#F3F5F5",
    padding: 13,
    borderRadius: 7,
  }}
  className="flex-row items-center justify-between w-full"
>
  <Text className="text-black font-Inmedium">
    {orgProvince && <Text className="font-Interbold">Province{"\n"}</Text>}
    {orgProvince || "Province"}
  </Text>
  <MaterialIcons name="arrow-drop-down" size={28} color="black" />
</TouchableOpacity>

                  </View>
            )}
{isOrgProvinceModalVisible && 
  renderProvinceModal(
    isOrgProvinceModalVisible,
    toggleOrgProvinceModal,
    orgCountry,
    handleOrgProvinceSelect
  )
}
{renderConstituencyModal(
  isOrgConstituencyModalVisible, 
  toggleOrgConstituencyModal, 
  handleOrgConstituencySelect,
  "Constituency"
)}


            {orgProvince && (
              <View className="mb-4">

                <TouchableOpacity
                  onPress={toggleOrgConstituencyModal}
                  style={{
                    backgroundColor: "#F3F5F5",
                    padding: 13,
                    borderRadius: 7,
                  }}
                  className="flex-row items-center justify-between w-full"
                >
                  <Text className="text-black font-Inmedium">
                    {orgConstituency && <Text className="font-Interbold">Constituency{"\n"}</Text>}
                    {orgConstituency || "Constituency"}
                  </Text>
                  <MaterialIcons name="arrow-drop-down" size={28} color="black" />
                </TouchableOpacity>
              </View>
            )}

            {/* Modal for Organization Country Selection */}
            <Modal
              visible={isOrgCountryModalVisible}
              transparent={true}
              animationType="slide"
            >
              <View className="flex-1 justify-center items-center bg-black/60">
                <View className=" p-5 rounded-lg w-4/5 relative mt-10 mb-20">
                  {/* Close Icon */}
                  <TouchableOpacity
                    onPress={toggleOrgCountryModal}
                    className="absolute top-3 right-3"
                  >
                    <MaterialIcons name="close" size={26} color="#fff" />
                  </TouchableOpacity>

                  <Text className="text-[20px] mb-2 text-white font-Interbold">
                    Select Country
                  </Text>

                  <FlatList
                    data={countries}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        onPress={() => handleOrgCountrySelect(item)}
                        className="p-3"
                        style={{
                          backgroundColor: "#F3F5F5",
                          padding: 13,
                          marginBottom: 10,
                          borderRadius: 7,
                        }}
                      >
                        <View className="flex-row items-center space-x-2">
                          {/* Location Icon */}
                          <Image
                            source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1737215476/location_x1ptxu.png' }}
                            className="w-4 h-4"
                            resizeMode="contain"
                          />
                          <Text className="text-base font-Inmedium text-black">{item}</Text>
                        </View>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </View>
            </Modal>
            <PhoneNumberInput 
    control={control} 
    selectedCountry={isIndividualSelected ? formData.country : formData.orgCountry} 
    name={isIndividualSelected ? "phone" : "orgPhone"}
    onPhoneChange={(phone) => updateFormData(isIndividualSelected ? 'phone' : 'orgPhone', phone)}
  />
            {errors.orgPhone && (
              <Text className="text-black font-Interbold">{errors.orgPhone.message}</Text>
            )}

               {/* Org Email */}
               <Controller
            control={control}
            name="orgEmail"
            rules={{ 
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format"
              }
            }}
            render={({ field: { onChange, value } }) => (
              <View className="mb-2 bg-[#F3F5F5] p-3 rounded-lg">
                <TextInput
                  placeholder="Organization Email"
                  placeholderTextColor={"black"}
                  value={value}
                  onChangeText={onChange}
                  keyboardType="email-address"
                  className="font-Interbold text-[12px] text-base py-2"
                />
              </View>
            )}
          />
            {errors.orgEmail && (
              <Text className="text-black font-Interbold">{errors.orgEmail.message}</Text>
            )}

            <Controller
              control={control}
              name="orgPassword"
              rules={{ required: "Organization password is required" }}
              render={({ field: { onChange, value } }) => (
                <FloatingLabelInput
                  labelText="Password"
                  value={value}
                  onChangeText={onChange}
                  isPasswordField={true} // Enable eye icon toggle
                  secureTextEntry
                />
              )}
            />

<TouchableOpacity
  onPress={toggleIndustryModal}
  style={{
    backgroundColor: "#F3F5F5",
    padding: 13,
    borderRadius: 7,
  }}
  className="flex-row items-center justify-between w-full"
>
  <Text className="text-black font-Inmedium">
    {organizationData.industry && (
      <Text className="font-Interbold">Type of Industry{"\n"}</Text>
    )}
    {organizationData.industry || "Type of Industry"}
  </Text>
  <MaterialIcons name="arrow-drop-down" size={28} color="black" />
</TouchableOpacity>

    {/* Organization Type */}
    <View className="mt-2">
    <TouchableOpacity
  onPress={toggleOrgTypeModal}
  style={{
    backgroundColor: "#F3F5F5",
    padding: 13,
    borderRadius: 7,
  }}
  className="flex-row items-center justify-between w-full"
>
  <Text className="text-black font-Inmedium">
    {selectedOrgType && (
      <Text className="font-Interbold">Type of Organization{"\n"}</Text>
    )}
    {selectedOrgType
      ? orgTypeLabels[selectedOrgType]
      : "Type of Organization"}
  </Text>
  <MaterialIcons name="arrow-drop-down" size={28} color="black" />
</TouchableOpacity>

</View>
            {errors.orgPassword && (
              <Text className="text-black font-Interbold">{errors.orgPassword.message}</Text>
            )}
            <View
              style={{
                borderBottomWidth: 5,
                borderBottomColor: "black",
                marginVertical: 10,
                marginTop: "",
                marginBottom: "20",
              }}
            ></View>
          </>
          </View>
        )}
          {renderOrgTypeModal()}
  {renderIndustryModal()}
        <View className="p-3 border-b-[#979797] border-b-[3px] bg-[#F3F5F5] rounded-lg mb-4 mt-20 flex-row items-center justify-center">
        <Image
                            source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1754783255/ea7c25b818e2673c0ce8465e95c6635482ef54cc_hy1sz6.png' }}
                         style={{width:25,height:25}}
                            resizeMode="contain"
                            className="flex-[0.2]"
                          />
  <Text className="text-black font-Interbold text-center text-[12px] flex-1">
    {generatedId}
  </Text>
 
</View>
<Text className="font-Intalic text-[10px] text-center mb-2">"As you complete the fields, a unique user identification number is automatically generated for you."</Text>
<TouchableOpacity
            onPress={handleSignup}
          disabled={isSubmitting}
          style={{
            backgroundColor: isSubmitting ? "#ccc" : "#102640", // Gray when disabled
            padding: 15,
            borderRadius: 5,
            marginBottom: 20,
          }}
          className="border-b-[#F3BE4B] border-b-[3px]"
        >
          <Text className="text-white text-center font-Interbold text-xl">
            {isSubmitting ? "Please wait..." : "Continue"}
          </Text>
        </TouchableOpacity>
   

        {/* Render Industry Modal */}
        {renderIndustryModal()}





        {/*Category Modal  */}
        <Modal visible={modalVisible} animationType="slide" transparent={true}>
          <View className="flex-1 justify-center items-center bg-black/60">
            <View className=" p-5 rounded-lg w-4/5 relative mt-10 mb-20">
              {/* Close Icon */}
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                className="absolute top-3 right-3 "
              >
                <MaterialIcons name="close" size={26} color="#fff" />
              </TouchableOpacity>

              {currentCategory ? (
                <Text className="mt-2 mb-2 text-white font-Interbold text-[20px] capitalize">
                  {currentCategory.replace(/([A-Z])/g, " $1")}
                </Text>
              ) : (
                <FlatList
                  data={countryList}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() =>
                        isIndividualSelected
                          ? handleSelectFarmerCountry(item)
                          : handleSelectOrgCountry(item)
                      }
                      className="p-3 border-b border-gray-300"
                    >
                      <Text className="text-base text-black">{item}</Text>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item) => item}
                />
              )}

              {currentOptions && (
                <FlatList
                  data={currentOptions}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => handleOptionSelect(item)}
                      className="p-3"
                      style={{
                        backgroundColor: "#FFFFFF",
                        padding: 13,
                        marginBottom: 10,
                        borderRadius: 7,
                      }}
                    >
                      <View className="flex-row items-center space-x-2">
                        <Image
                          source={{ uri: 'https://res.cloudinary.com/dizs0asmy/image/upload/v1739305628/User_2_cidfri.png' }}
                          className="w-6  h-6"
                          resizeMode="contain"
                        />
                        <Text className="text-base text-black font-Inmedium">{item}</Text>
                      </View>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item) => item}
                />
              )}
            </View>
          </View>
        </Modal>
      </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  modalContent: {
    backgroundColor: "#102640",
    padding: 20,
    borderRadius: 8,
    width: "80%",
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 18,
    color: "white",
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  modalContainer: {
    paddingBottom: 20,
  },
  optionItem: {
    padding: 16,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  optionText: {
    fontSize: 14,
    color: "#fff",
  },
  icon: {
    width: 32,
    height: 32,
    marginRight: 10,
  },
  closeButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#FDBB26",
    borderRadius: 5,
  },
  closeButtonText: {
    textAlign: "center",
    fontSize: 16,
    color: "white",
  },
  input: {
    color: "black",
    padding: 20,
    fontSize: 16,
    width: "100%",

    backgroundColor: "#F3F5F5",
    borderRadius: 8, // Border radius
  },
  label: {
    paddingLeft: 10,
    fontFamily: "Inter",
    color: "black",
    zIndex: 1,
    marginTop: -5,
    position: "absolute",

  },
  input: {
    height: 60,
    backgroundColor: "#F3F5F5",
    marginBottom: 10,
    borderRadius: 5,
    paddingLeft: 10,
    color: "black",
    fontSize: 16,

  },
  countryButton: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
  },
  submitButton: {
    backgroundColor: "#FDBB26",
    padding: 15,
    borderRadius: 5,
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  modalContent: {
    backgroundColor: "#102640",
    padding: 20,
    borderRadius: 8,
    width: "80%",
  },
  modalTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  modalItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  modalText: {
    fontSize: 16,
    color: "white",
  },
  closeModalButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#FDBB26",
    borderRadius: 5,
    alignItems: "center",
  },
  categoryButton: {
    padding: 10,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 5,
  },
});

export default SignupScreen;
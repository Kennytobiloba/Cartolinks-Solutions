import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Pressable,
  Animated,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Feather from "@expo/vector-icons/Feather";
import { RFValue } from "react-native-responsive-fontsize"; 
import "../global.css";

const { width } = Dimensions.get("window"); 

const images = [
  { id: 1, uri: "https://picsum.photos/200/300?random=1" },
  { id: 2, uri: "https://picsum.photos/200/300?random=2" },
  { id: 3, uri: "https://picsum.photos/200/300?random=3" },
  { id: 4, uri: "https://picsum.photos/200/300?random=4" },
  { id: 5, uri: "https://picsum.photos/200/300?random=5" },
  { id: 6, uri: "https://picsum.photos/200/300?random=6" },
  { id: 7, uri: "https://picsum.photos/200/300?random=7" },
  { id: 8, uri: "https://picsum.photos/200/300?random=8" },
  { id: 9, uri: "https://picsum.photos/200/300?random=9" },
  { id: 10, uri: "https://picsum.photos/200/300?random=10" },
];

const InterviewScreen = () => {
  const [activeTab, setActiveTab] = useState("Smart Script");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Animation state
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = (id: number) => {
    setSelectedImage(id);

    // Animate scale when clicked
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: "black", padding:22}}
        className="flex-1 px-4"
      >
        <ScrollView>
          {/* Close Button */}
          <View className="items-start mt-6">
            <View className="p-3 rounded-full">
              <FontAwesome name="times" size={24} color="white" />
            </View>
          </View>

          {/* Tabs */}
          <View className="flex-row justify-center mt-6 mb-4">
            <TouchableOpacity
              className={`px-6 py-2 border-b-2 ${
                activeTab === "Smart Script"
                  ? "border-blue-500"
                  : "border-transparent"
              }`}
              onPress={() => setActiveTab("Smart Script")}
            >
              <Text
                style={{ fontSize: RFValue(16) }}
                className={`${
                  activeTab === "Smart Script"
                    ? "text-blue-500 font-bold"
                    : "text-white"
                }`}
              >
                Smart Script
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className={`px-6 py-2 border-b-2 ${
                activeTab === "Advance Script"
                  ? "border-blue-500"
                  : "border-transparent"
              }`}
              onPress={() => setActiveTab("Advance Script")}
            >
              <Text
                style={{ fontSize: RFValue(16) }}
                className={`${
                  activeTab === "Advance Script"
                    ? "text-white font-bold"
                    : "text-white"
                }`}
              >
                Advance Script
              </Text>
            </TouchableOpacity>
          </View>

          {/* Content */}
          <View className="px-4 mt-4">
            {activeTab === "Smart Script" ? (
              <Text
                style={{ fontSize: RFValue(20) }}
                className="font-semibold text-white"
              >
                What type of Poster do you want to create?
              </Text>
            ) : (
              <Text
                style={{ fontSize: RFValue(18) }}
                className="font-semibold text-white"
              >
                This is Advance Script
              </Text>
            )}
          </View>

          {/* Image Swipe */}
          <View className="mt-6">
            <FlatList
              data={images}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => handlePress(item.id)}
                  className="mr-4"
                >
                  <Animated.Image
                    source={{ uri: item.uri }}
                    className="w-48 h-64 rounded-xl"
                    style={{
                      transform: [
                        { scale: selectedImage === item.id ? scaleAnim : 1 },
                      ],
                      borderWidth: selectedImage === item.id ? 3 : 0,
                      borderColor:
                        selectedImage === item.id ? "white" : "transparent",
                    }}
                  />
                </Pressable>
              )}
            />

            {/* Description Box */}
            <View className="mt-6 bg-white/10 shadow-2xl shadow-black/70 px-6 py-6 rounded-2xl">
              <Text
                style={{ fontSize: RFValue(15) }}
                className="text-white leading-7 font-medium mb-4"
              >
                Stunning promotional image of a deliciously decorated cake,
                emphasizing its layers, frosting, and toppings in an enticing
                setting.
              </Text>
              <View className="flex justify-end items-end mt-10">
                <Feather name="image" size={28} color="white" />
              </View>
            </View>

            {/* Settings Box */}
            <Text
              style={{ fontSize: RFValue(16) }}
              className="text-white mt-4 font-bold"
            >
              Settings
            </Text>
            <View className="mt-6 bg-white/10 shadow-2xl shadow-black/70 px-6 py-8 rounded-2xl flex flex-col gap-10">
              <View className="flex-row justify-between items-center">
                <Text
                  style={{ fontSize: RFValue(15) }}
                  className="text-white font-semibold"
                >
                  Size
                </Text>
                <View className="flex flex-row items-center gap-4">
                  <Text
                    style={{ fontSize: RFValue(14) }}
                    className="text-gray-300"
                  >
                    1080 × 1920 px
                  </Text>
                  <Feather name="chevron-right" size={24} color="white" />
                </View>
              </View>
              <View className="flex-row justify-between items-center">
                <Text
                  style={{ fontSize: RFValue(15) }}
                  className="text-white font-semibold"
                >
                  Category
                </Text>
                <View className="flex flex-row items-center gap-4">
                  <Text
                    style={{ fontSize: RFValue(14) }}
                    className="text-gray-300"
                  >
                    Food and breverage
                  </Text>
                  <Feather name="chevron-right" size={24} color="white" />
                </View>
              </View>
            </View>

            {/* Generate Button */}
            <TouchableOpacity
              style={{ width: width * 0.8 }}
              className="self-center mt-6 bg-white py-4 rounded-2xl items-center shadow-lg "
            >
              <Text
                style={{ fontSize: RFValue(16) }}
                className="text-black font-semibold"
              >
                Generate
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default InterviewScreen;

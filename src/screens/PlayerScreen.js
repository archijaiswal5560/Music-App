import React, { useEffect, useRef } from "react";
import { View, Text, Animated, TouchableOpacity } from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import tw from "twrnc";

export default function MusicPlayerScreen() {
  const spinValue = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(spinValue, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: true,
    }).start(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleValue, {
            toValue: 1.05,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(scaleValue, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={tw`flex-1 bg-black justify-between pb-5`}>
      <View style={tw`relative items-center`}>
        <Animated.Image
          source={require("../../assets/Playerbg.jpg")}
          style={[
            tw`w-full h-[569.37px] opacity-[80%] rounded-2xl`,
            { transform: [{ rotate: spin }, { scale: scaleValue }] },
          ]}
          resizeMode="cover"
        />
        <View style={tw`mt-3 absolute bottom-0 items-center`}>
          <Text style={tw`text-[#E69A15] text-lg font-semibold`}>
            Alone in the Abyss
          </Text>
          <Text style={tw`text-gray-400 text-sm mt-1`}>Youlakou</Text>
        </View>
      </View>

      <View style={tw`px-6`}>
        <View style={tw`flex-row justify-between items-center mb-1`}>
          <Text style={tw`text-gray-300 text-sm`}>Dynamic Warmup |</Text>
          <Text style={tw`text-gray-300 text-sm`}>4 min</Text>
        </View>

        <View style={tw`w-full h-1 bg-gray-700 rounded-full`}>
          <View style={tw`w-2/5 h-1 bg-[#E69A15] rounded-full`} />
        </View>

        <View style={tw`flex-row justify-center items-center mt-8`}>
          <TouchableOpacity style={tw`mx-3`}>
            <Feather name="repeat" size={22} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={tw`mx-3`}>
            <Ionicons name="play-skip-back" size={30} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            style={tw`mx-3 bg-white rounded-full p-4 shadow-lg`}
          >
            <Ionicons name="play" size={30} color="black" />
          </TouchableOpacity>

          <TouchableOpacity style={tw`mx-3`}>
            <Ionicons name="play-skip-forward" size={30} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={tw`mx-3`}>
            <Feather name="volume-2" size={22} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <View
        style={tw`flex-row justify-around bg-[#111] items-center py-4 rounded-t-2xl border-gray-700`}
      >
        <TouchableOpacity style={tw`items-center`}>
          <Ionicons name="heart-outline" size={24} color="white" />
          <Text style={tw`text-gray-400 text-xs text-center mt-1`}>
            Favorite
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`items-center`}>
          <Ionicons name="search-outline" size={24} color="white" />
          <Text style={tw`text-gray-400 text-xs text-center mt-1`}>Search</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`items-center`}>
          <Ionicons name="home-outline" size={24} color="white" />
          <Text style={tw`text-gray-400 text-xs text-center mt-1`}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`items-center`}>
          <Ionicons name="cart-outline" size={24} color="white" />
          <Text style={tw`text-gray-400 text-xs text-center mt-1`}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`items-center`}>
          <Ionicons name="person" size={24} color="#E69A15" />
          <Text style={tw`text-yellow-400 text-xs text-center mt-1`}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

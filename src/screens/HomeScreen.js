import React from "react";
import { View, Text, ImageBackground, TouchableOpacity } from "react-native";
import tw from "twrnc";

export default function HomeScreen({ navigation }) {
  return (
    <View style={tw`flex-1 bg-black`}>
      <ImageBackground
        source={require("../../assets/bg.jpg")} 
        style={tw`flex-1 relative h-[648px] justify-end`}
        resizeMode="cover"
      >
        <Text
          style={tw`text-white px-10 absolute bottom-0 left-0  text-[40px] font-bold mb-6`}
        >
          Dancing between{"\n"}The shadows{"\n"}Of rhythm
        </Text>
      </ImageBackground>

      <View style={tw` pb-10 `}>
        <View style={tw`w-[261px] bg-black/90 pb-10 rounded-full mx-auto`}>
          <TouchableOpacity
            style={tw`bg-[#FF2E00] py-3 rounded-2xl mb-4`}
            onPress={() => navigation.navigate("Gallery")}
          >
            <Text style={tw`text-black text-center text-lg font-semibold`}>
              Get started
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={tw`border border-[#ff3b00] py-3 rounded-2xl`}
          >
            <Text style={tw`text-[#ff3b00] text-center text-lg font-semibold`}>
              Continue with Email
            </Text>
          </TouchableOpacity>

          <Text style={tw`text-gray-400 text-xs text-center mt-4`}>
            by continuing you agree to terms of services and Privacy policy
          </Text>
        </View>
      </View>
    </View>
  );
}

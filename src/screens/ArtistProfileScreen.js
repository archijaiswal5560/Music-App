import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function ArtistProfileScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { artist } = route.params || {};

  const sampleSongs = [
    { title: "Echoes of You", duration: "3:42" },
    { title: "Fading Memories", duration: "4:12" },
    { title: "Under the Moon", duration: "3:58" },
    { title: "Alone Again", duration: "4:21" },
  ];

  return (
    <View style={tw`flex-1 bg-black`}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={tw`items-center mt-8`}>
          <Text style={tw`text-[#E69A15] text-2xl font-bold mb-4`}>
            {artist?.title || "Unknown Artist"}
          </Text>

          <Image
            source={artist?.image}
            style={tw`w-40 h-40 rounded-full mb-4`}
            resizeMode="cover"
          />
          <Text style={tw`text-gray-400 text-sm mb-2`}>
            {artist?.year || "—"}
          </Text>
        </View>

        <View style={tw`mt-8 px-6`}>
          <Text style={tw`text-[#FF2E00] text-lg font-bold mb-4`}>
            Songs by {artist?.title || "Artist"}
          </Text>

          {sampleSongs.map((song, index) => (
            <TouchableOpacity
              key={index}
              style={tw`flex-row justify-between items-center py-3 border-b border-gray-800`}
              onPress={() => navigation.navigate("Player", { song })}
            >
              <View>
                <Text style={tw`text-[#CBC8C8] text-base font-semibold`}>
                  {song.title}
                </Text>
                <Text style={tw`text-gray-500 text-xs`}>{song.duration}</Text>
              </View>
              <Ionicons name="play-circle-outline" size={24} color="#F8A245" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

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

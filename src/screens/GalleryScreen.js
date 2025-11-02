import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import d1 from "../../assets/d1.jpg";
import d2 from "../../assets/d2.jpg";
import d3 from "../../assets/d3.jpg";
import p1 from "../../assets/p1.jpg";
import p2 from "../../assets/p2.jpg";
export default function GalleryScreen() {
  const navigation = useNavigation();

  const discography = [
    {
      title: "Dead Inside",
      year: 2020,
      image: d1,
    },
    {
      title: "Alone",
      year: 2023,
      image: d2,
    },
    {
      title: "Heartless",
      year: 2023,
      image: d3,
    },
  ];

  const popularSingles = [
    {
      title: "We Are Chaos",
      year: 2023,
      artist: "Easy Living",
      image: p1,
    },
    {
      title: "Smile",
      year: 2023,
      artist: "Berrechild",
      image: p2,
    },
  ];

  return (
    <View style={tw`flex-1 bg-black justify-between pb-5`}>
      <ScrollView showsVerticalScrollIndicator={false} style={tw`flex-1 `}>
        <View style={tw`items-center `}>
          <Image
            source={require("../../assets/gallerybg.jpg")}
            style={tw`w-full h-[367px] rounded-2xl`}
            resizeMode="cover"
          />
          <View style={tw`absolute left-5 w-[163px]  bottom-5`}>
            <Text style={tw`text-white text-[36px]  font-bold mt-4`}>
              A.L.O.N.E
            </Text>
            <TouchableOpacity
              style={[
                tw`px-6 py-2 w-[127px] rounded-full mt-3`,
                { backgroundColor: "#FF2E00" },
              ]}
            >
              <Text style={tw`text-[#131313] w-[127px]  text-lg font-bold`}>
                Subscribe
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={tw`flex-row justify-center mt-3`}>
          <View
            style={[
              tw`w-[41px] h-[7px] rounded-full mx-1`,
              { backgroundColor: "#FF2E00" },
            ]}
          />
          <View
            style={[
              tw`w-[7px] h-[7px] rounded-full mx-1`,
              { backgroundColor: "#475569" },
            ]}
          />
          <View
            style={[
              tw`w-[7px] h-[7px] rounded-full mx-1`,
              { backgroundColor: "#475569" },
            ]}
          />
        </View>

        <View style={tw`mt-6 px-4`}>
          <View style={tw`flex-row justify-between items-center mb-2`}>
            <Text style={[tw`text-lg font-bold`, { color: "#FF2E00" }]}>
              Discography
            </Text>
            <Text style={[tw`text-[14px]`, { color: "#F8A245" }]}>See all</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {discography.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={tw`mr-4`}
                activeOpacity={0.8}
                onPress={() => navigation.navigate("ArtistProfile", { artist:item })}
              >
                <Image
                  source={item.image}
                  style={tw`w-32 h-32 rounded-lg`}
                  resizeMode="cover"
                />
                <Text style={tw`text-[#CBC8C8] text-sm mt-1`}>
                  {item.title}
                </Text>
                <Text style={tw`text-[#847D7D] text-xs`}>{item.year}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={tw`mt-8 px-4 mb-8`}>
          <View style={tw`flex-row justify-between items-center mb-2`}>
            <Text style={[tw`text-lg font-bold`, { color: "#CBC8C8" }]}>
              Popular Singles
            </Text>
            <Text style={[tw`text-[14px]`, { color: "#F8A245" }]}>See all</Text>
          </View>

          {popularSingles.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={tw``}
              activeOpacity={0.8}
              onPress={() => navigation.navigate("Player", { item })}
            >
              <View
                key={index}
                style={[
                  tw`flex-row items-center justify-between rounded-xl p-3 mb-3`,
                ]}
              >
                <View style={tw`flex-row items-center`}>
                  <Image
                    source={item.image}
                    style={tw`w-16 h-16 rounded-lg mr-3`}
                    resizeMode="cover"
                  />
                  <View>
                    <Text style={tw`text-[#CBC8C8] font-semibold text-base`}>
                      {item.title}
                    </Text>
                    <Text style={tw`text-gray-400 text-xs`}>
                      {item.year} • {item.artist}
                    </Text>
                  </View>
                </View>

                <Ionicons name="ellipsis-vertical" size={20} color="white" />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View
        style={tw`flex-row justify-around items-center bg-[#111] py-4 rounded-t-2xl border-gray-700`}
      >
        <TouchableOpacity style={tw`items-center `}>
          <Ionicons name="heart-outline" size={24} color="white" />
          <Text style={tw`text-gray-400 text-xs text-center mt-1`}>
            Favorite
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`items-center `}>
          <Ionicons name="search-outline" size={24} color="white" />
          <Text style={tw`text-gray-400 text-xs text-center mt-1`}>Search</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`items-center `}>
          <Ionicons name="home-outline" size={24} color="white" />
          <Text style={tw`text-gray-400 text-xs text-center mt-1`}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`items-center `}>
          <Ionicons name="cart-outline" size={24} color="white" />
          <Text style={tw`text-gray-400 text-xs text-center mt-1`}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`items-center `}>
          <Ionicons name="person" size={24} color="#E69A15" />
          <Text style={tw`text-yellow-400 text-xs text-center mt-1`}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

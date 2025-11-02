import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'twrnc';

export default function TrackListItem({ item = {} }) {
  const title = item.title || 'Untitled';
  const artist = item.artist || 'Unknown';
  const duration = item.duration || 0;

  return (
    <TouchableOpacity style={tw`flex-row items-center p-3`}>
      <View style={tw`w-14 h-14 rounded bg-gray-700`} />
      <View style={tw`ml-3 flex-1`}>
        <Text style={tw`text-white font-semibold`}>{title}</Text>
        <Text style={tw`text-gray-300 text-sm mt-1`}>{artist}</Text>
      </View>
      <Text style={tw`text-gray-400`}>
        {Math.floor(duration / 60)}:{('0' + (duration % 60)).slice(-2)}
      </Text>
    </TouchableOpacity>
  );
}

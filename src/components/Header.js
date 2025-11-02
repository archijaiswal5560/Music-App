import React from 'react';
import { View, Text } from 'react-native';
import tw from 'twrnc';

export default function Header({ title }) {
  return (
    <View style={tw`w-full px-4 py-3 flex-row items-center justify-between`}>
      <Text style={tw`text-white text-xl font-bold`}>{title}</Text>
    </View>
  );
}

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen.js';
import GalleryScreen from '../screens/GalleryScreen.js';
import PlayerScreen from '../screens/PlayerScreen.js';
import ArtistProfileScreen from '../screens/ArtistProfileScreen.js';

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen}  options={{ headerShown: false }} />
      <Stack.Screen name="Gallery" component={GalleryScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ArtistProfile" component={ArtistProfileScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Player" component={PlayerScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}

import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Music } from 'lucide-react-native';

import { useRouter } from 'expo-router';

export default function Index() {
  // Mock album data

  const router = useRouter();

  const albums = [
    { id: 1, uri: 'https://example.com/album1.jpg' },
    { id: 2, uri: 'https://example.com/album2.jpg' },
    { id: 3, uri: 'https://example.com/album3.jpg' },
    { id: 4, uri: 'https://example.com/album4.jpg' },
    { id: 5, uri: 'https://example.com/album5.jpg' },
    { id: 6, uri: 'https://example.com/album6.jpg' },
    { id: 7, uri: 'https://example.com/album7.jpg' },
    { id: 8, uri: 'https://example.com/album8.jpg' },
  ];

  return (
        <View className="px-6 pt-20 pb-12">
          {/* Logo and App Name */}
          <View className="flex-row items-center mb-8">
            <View className="w-12 h-12 bg-indigo-100 rounded-full items-center justify-center">
              <Music color={"indigo"} size={24} />
            </View>
            <Text className="text-2xl font-bold ml-3 text-gray-900">Spotpal</Text>
          </View>

          {/* Main Heading */}
          <Text className="text-4xl font-bold text-gray-900 mb-2">
            Discover your friends'
          </Text>
          <Text className="text-4xl font-bold text-gray-900 mb-8">
            music journey.
          </Text>

          {/* Album Grid */}
          <View className="flex-row flex-wrap gap-3 mb-12">
            {albums.map((album) => (
              <View 
                key={album.id}
                className="basis-[30%] aspect-square bg-gray-100 rounded-xl overflow-hidden"
                style={{ minWidth: 0 }}
              >
                <Image
                  source={{ uri: album.uri }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>
            ))}
          </View>

          {/* Description Text */}
          <Text className="text-gray-600 text-base mb-8">
            Connect with friends and explore their musical tastes. See what they're 
            listening to right now and discover new favorites.
          </Text>

          {/* Login Button */}
          <TouchableOpacity 
            className="bg-indigo-600 rounded-full py-4 px-6 items-center flex-row justify-center"
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/home')}
          >
            <View className="flex-row gap-3 items-center">
              <Music color={"white"} size={20} />
              <Text className="text-white font-semibold text-lg">
                Connect Your Spotify Account
              </Text>
            </View>
          </TouchableOpacity>
        </View>
  );
}
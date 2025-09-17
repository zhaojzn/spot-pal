import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Music, User, Clock } from 'lucide-react-native';

// Mock data for friend activities
const friendActivities = [
  {
    id: '1',
    username: 'Sarah_Music',
    song: 'Midnight Rain',
    artist: 'Taylor Swift',
    platform: 'Apple Music',
    timeAgo: '2 mins ago',
    avatarUrl: 'https://example.com/avatar1.jpg'
  },
  {
    id: '2',
    username: 'Mike_Beats',
    song: 'Blinding Lights',
    artist: 'The Weeknd',
    platform: 'Spotify',
    timeAgo: '15 mins ago',
    avatarUrl: 'https://example.com/avatar2.jpg'
  },
  {
    id: '3',
    username: 'DJ_Emma',
    song: 'As It Was',
    artist: 'Harry Styles',
    platform: 'Apple Music',
    timeAgo: '45 mins ago',
    avatarUrl: 'https://example.com/avatar3.jpg'
  },
  {
    id: '4',
    username: 'Alex_Groove',
    song: 'Anti-Hero',
    artist: 'Taylor Swift',
    platform: 'Spotify',
    timeAgo: '1 hr ago',
    avatarUrl: 'https://example.com/avatar4.jpg'
  },
  {
    id: '5',
    username: 'Rhythm_Rachel',
    song: 'Unholy',
    artist: 'Sam Smith',
    platform: 'Apple Music',
    timeAgo: '2 hrs ago',
    avatarUrl: 'https://example.com/avatar5.jpg'
  }
];

export default function Home() {
  // Get random avatar images for our mock data
  const avatarImages = [
    'https://example.com/avatar1.jpg',
    'https://example.com/avatar2.jpg',
    'https://example.com/avatar3.jpg',
    'https://example.com/avatar4.jpg',
    'https://example.com/avatar5.jpg',
  ];

  return (
    <View className="flex-1 pt-20 bg-white">
      {/* Header */}
      <View className="px-6 pt-4 pb-2">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3 mb-7">
            <View className="w-10 h-10 rounded-full bg-indigo-100 items-center justify-center">
              <Music color={"indigo"} size={24} />
            </View>
            <Text className="text-2xl font-bold text-gray-900">Spotpal</Text>
          </View>
        </View>
      </View>

      {/* Title Section */}
      <View className="px-6 pb-4">
        <Text className="text-2xl font-bold text-gray-900">Friend Activity</Text>
        <Text className="text-base text-gray-500 mt-1">
          See what music your friends are listening to right now
        </Text>
      </View>

      {/* Friend Activity Feed */}
      <ScrollView className="flex-1 px-6">
        {friendActivities.map((activity, index) => (
          <View 
            key={activity.id}
            className={`flex-row items-center py-4 ${
              index !== friendActivities.length - 1 ? 'border-b border-gray-100' : ''
            }`}
          >
            <Image
              source={{ uri: avatarImages[index] }}
              className="w-12 h-12 rounded-full bg-gray-200"
            />
            <View className="flex-1 ml-3">
              <Text className="text-sm font-semibold text-gray-900">
                {activity.username}
              </Text>
              <Text className="text-base font-medium text-gray-900">
                {activity.song} — {activity.artist}
              </Text>
              <View className="flex-row items-center mt-1">
                <Text className="text-sm text-gray-500">
                  {activity.platform}
                </Text>
              </View>
            </View>
            <Text className="text-sm text-gray-400">{activity.timeAgo}</Text>
          </View>
        ))}
      </ScrollView>


    </View>
  );
}
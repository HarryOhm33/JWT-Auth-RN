import React from 'react';
import { View, Text, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';
import Animated, { FadeInUp, FadeIn } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Profile = () => {
  const { user } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 p-4"
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <Animated.View
          entering={FadeInUp.duration(500)}
          className="bg-gray-800 rounded-xl overflow-hidden"
        >
          {/* Profile Header */}
          <View className="p-6 bg-gradient-to-r from-purple-600 to-indigo-600">
            <View className="flex-row items-center">
              <View className="w-16 h-16 bg-white/20 rounded-full items-center justify-center mr-4">
                <Icon name="person" size={32} color="white" />
              </View>
              <View>
                <Text className="text-2xl font-bold text-white">
                  Your Profile
                </Text>
                <Text className="text-purple-200 mt-1">
                  Personal information and account details
                </Text>
              </View>
            </View>
          </View>

          {/* Profile Content */}
          <View className="p-6">
            <Animated.View entering={FadeIn.delay(200)} className="space-y-4">
              {/* Personal Information */}
              <View className="bg-gray-700 rounded-lg p-4">
                <View className="flex-row items-center mb-4">
                  <Icon name="person" size={20} color="#c084fc" />
                  <Text className="text-xl font-semibold text-white ml-2">
                    Personal Information
                  </Text>
                </View>
                <View className="space-y-3">
                  <View className="flex-row justify-between items-center p-3 bg-gray-600 rounded-lg">
                    <Text className="font-medium text-gray-300">Name</Text>
                    <Text className="text-white font-semibold flex-1 text-right ml-4">
                      {user?.name}
                    </Text>
                  </View>
                  <View className="flex-row justify-between items-center p-3 bg-gray-600 rounded-lg">
                    <Text className="font-medium text-gray-300">Email</Text>
                    <Text className="text-white font-semibold flex-1 text-right ml-4">
                      {user?.email}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Account Status */}
              <View className="bg-gray-700 rounded-lg p-4">
                <View className="flex-row items-center mb-4">
                  <Icon name="check-circle" size={20} color="#4ade80" />
                  <Text className="text-xl font-semibold text-white ml-2">
                    Account Status
                  </Text>
                </View>
                <View className="flex-row justify-between items-center p-3 bg-gray-600 rounded-lg">
                  <Text className="font-medium text-gray-300">Status</Text>
                  <View className="flex-row items-center">
                    <View className="w-2 h-2 bg-green-400 rounded-full mr-2" />
                    <Text className="text-green-400 font-semibold">Active</Text>
                  </View>
                </View>
              </View>

              {/* Member Since */}
              <View className="bg-gray-700 rounded-lg p-4">
                <View className="flex-row items-center mb-4">
                  <Icon name="calendar-today" size={20} color="#60a5fa" />
                  <Text className="text-xl font-semibold text-white ml-2">
                    Account Details
                  </Text>
                </View>
                <View className="flex-row justify-between items-center p-3 bg-gray-600 rounded-lg">
                  <Text className="font-medium text-gray-300">
                    Member Since
                  </Text>
                  <Text className="text-white font-semibold">
                    {new Date().toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                    })}
                  </Text>
                </View>
              </View>
            </Animated.View>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

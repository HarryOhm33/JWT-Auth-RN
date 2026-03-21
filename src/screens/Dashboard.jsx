import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';
import Animated, { FadeInUp, FadeIn } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Dashboard = ({ navigation }) => {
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
          {/* Header */}
          <View className="p-6 bg-gradient-to-r from-purple-600 to-indigo-600">
            <Text className="text-3xl font-bold text-white">Dashboard</Text>
            <Text className="text-purple-200 mt-1">
              Welcome to your personal space
            </Text>
          </View>

          {user && (
            <View className="p-6">
              {/* Welcome Message */}
              <Animated.View entering={FadeIn.delay(200)} className="mb-6">
                <Text className="text-xl font-semibold text-white mb-2">
                  Hello, {user.name}!
                </Text>
                <Text className="text-gray-400">
                  Welcome back to your dashboard. Everything is looking good.
                </Text>
              </Animated.View>

              {/* Profile Link */}
              <Animated.View entering={FadeIn.delay(300)} className="mb-6">
                <TouchableOpacity
                  onPress={() => navigation.navigate('Profile')}
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-3 rounded-lg flex-row items-center"
                  activeOpacity={0.8}
                >
                  <Icon name="person" size={20} color="white" />
                  <Text className="text-white font-medium ml-2 flex-1">
                    View Your Profile
                  </Text>
                  <Icon name="arrow-forward" size={16} color="white" />
                </TouchableOpacity>
              </Animated.View>

              {/* Account Status */}
              <Animated.View
                entering={FadeIn.delay(400)}
                className="bg-gray-700 rounded-lg p-6"
              >
                <View className="flex-row items-center justify-between mb-4">
                  <Text className="text-xl font-semibold text-white">
                    Account Status
                  </Text>
                  <Icon name="check-circle" size={24} color="#4ade80" />
                </View>
                <View className="flex-row items-center">
                  <View className="w-3 h-3 bg-green-500 rounded-full mr-2" />
                  <Text className="text-green-400">
                    Your account is active and secure
                  </Text>
                </View>
              </Animated.View>
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Dashboard;

import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../contexts/AuthContext';

const Home = ({ navigation }) => {
  const { user } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        className="p-4"
      >
        <Animated.View
          entering={FadeInUp.duration(500)}
          className="items-center justify-center flex-1"
        >
          {/* Icon */}
          <View className="w-20 h-20 bg-purple-600 rounded-full items-center justify-center mb-6">
            <Icon name="home" size={40} color="white" />
          </View>

          {/* Title */}
          <Text className="text-4xl font-bold text-white mb-4 text-center">
            Welcome to Our Platform
          </Text>

          <Text className="text-lg text-gray-400 text-center mb-8 px-4">
            Discover amazing features and services designed to help you succeed
            in your journey.
          </Text>

          <View className="w-full space-y-3 px-4">
            {/* IF USER LOGGED IN */}
            {user ? (
              <>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Dashboard')}
                  className="bg-purple-600 py-3 rounded-lg flex-row items-center justify-center"
                  activeOpacity={0.8}
                >
                  <Text className="text-white font-semibold mr-2">
                    Go to Dashboard
                  </Text>
                  <Icon name="dashboard" size={20} color="white" />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => navigation.navigate('Profile')}
                  className="bg-gray-700 py-3 rounded-lg border border-gray-600"
                  activeOpacity={0.8}
                >
                  <Text className="text-white font-semibold text-center">
                    View Profile
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                {/* NOT LOGGED IN */}
                <TouchableOpacity
                  onPress={() => navigation.navigate('Signup')}
                  className="bg-purple-600 py-3 rounded-lg flex-row items-center justify-center"
                  activeOpacity={0.8}
                >
                  <Text className="text-white font-semibold mr-2">
                    Get Started
                  </Text>
                  <Icon name="arrow-forward" size={20} color="white" />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => navigation.navigate('Login')}
                  className="bg-gray-700 py-3 rounded-lg border border-gray-600"
                  activeOpacity={0.8}
                >
                  <Text className="text-white font-semibold text-center">
                    Sign In
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </Animated.View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default Home;

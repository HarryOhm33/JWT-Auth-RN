import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { useAuth } from './AuthContext';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const navigation = useNavigation();

  // 🔄 Redirect after delay
  useEffect(() => {
    if (!loading && !user) {
      const timer = setTimeout(() => {
        navigation.replace('Login');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [loading, user]);

  // ⏳ Optional loader
  if (loading) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center">
        <Text className="text-gray-400 text-base">Verifying access...</Text>
      </View>
    );
  }

  // 🚫 Access Denied UI
  if (!user) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center px-4">
        <Animated.View
          entering={FadeInUp.duration(500)}
          className="bg-gray-800 p-6 rounded-2xl w-full max-w-md items-center"
        >
          <View className="w-16 h-16 bg-red-500/20 rounded-full items-center justify-center mb-4">
            <MaterialIcons name="error-outline" size={32} color="#ef4444" />
          </View>

          <Text className="text-white text-xl font-bold mb-2">
            Access Denied
          </Text>

          <Text className="text-gray-400 text-center mb-4">
            You need to be logged in to access this screen.
          </Text>

          <Text className="text-gray-500 text-sm text-center">
            Redirecting to login...
          </Text>
        </Animated.View>
      </View>
    );
  }

  // Authorized → show screen
  return children;
};

export default ProtectedRoute;

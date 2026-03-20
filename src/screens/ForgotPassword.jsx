import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useAuth } from '../contexts/AuthContext';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';

const ForgotPassword = ({ navigation }) => {
  const { forgotPassword, loading } = useAuth();
  const [email, setEmail] = useState('');

  const handleSubmit = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email.');
      return;
    }

    await forgotPassword(email);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        className="p-4"
      >
        <Animated.View
          entering={FadeInUp.duration(500)}
          className="bg-gray-800 p-6 rounded-xl w-full"
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="flex-row items-center mb-6"
          >
            <Icon name="arrow-back" size={20} color="#c084fc" />
            <Text className="text-purple-400 ml-2">Back to Login</Text>
          </TouchableOpacity>

          <View className="items-center mb-8">
            <View className="w-16 h-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full items-center justify-center mb-4">
              <Icon name="email" size={32} color="white" />
            </View>
            <Text className="text-3xl font-bold text-white mb-2">Reset Password</Text>
            <Text className="text-gray-400 text-center">
              Enter your email to receive a reset link
            </Text>
          </View>

          <View className="space-y-6">
            <View className="flex-row items-center bg-gray-700 rounded-lg border border-gray-600 px-3">
              <Icon name="email" size={20} color="#6b7280" />
              <TextInput
                className="flex-1 py-3 px-2 text-white"
                placeholder="Email Address"
                placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <TouchableOpacity
              onPress={handleSubmit}
              disabled={loading}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 py-3 rounded-lg items-center"
              activeOpacity={0.8}
            >
              {loading ? (
                <Text className="text-white font-semibold">Sending...</Text>
              ) : (
                <Text className="text-white font-semibold">Send Reset Link</Text>
              )}
            </TouchableOpacity>
          </View>

          <View className="mt-6 items-center">
            <Text className="text-gray-400">
              Remember your password?{' '}
              <Text
                onPress={() => navigation.navigate('Login')}
                className="text-purple-400 font-medium"
              >
                Login here
              </Text>
            </Text>
          </View>
        </Animated.View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default ForgotPassword;
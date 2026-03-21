import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useAuth } from '../contexts/AuthContext';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, loading } = useAuth();

  const handleLogin = async () => {
    const success = await login(email, password);

    if (success) {
      // Navigation handled in AuthContext
    } else {
      setEmail('');
      setPassword('');
    }
  };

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
          className="bg-gray-800 p-6 rounded-xl w-full mt-10"
        >
          {/* Header */}
          <View className="items-center mb-8">
            <View className="w-16 h-16 bg-purple-600 rounded-full items-center justify-center mb-4">
              <Icon name="login" size={32} color="white" />
            </View>
            <Text className="text-3xl font-bold text-white mb-2">
              Welcome Back
            </Text>
            <Text className="text-gray-400">Log in to your account</Text>
          </View>

          {/* Inputs */}
          <View className="space-y-4">
            {/* Email */}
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

            {/* Password */}
            <View className="flex-row items-center bg-gray-700 rounded-lg border border-gray-600 px-3">
              <Icon name="lock" size={20} color="#6b7280" />
              <TextInput
                className="flex-1 py-3 px-2 text-white"
                placeholder="Password"
                placeholderTextColor="#9ca3af"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Icon
                  name={showPassword ? 'visibility-off' : 'visibility'}
                  size={20}
                  color="#6b7280"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
            className="items-end mt-2"
          >
            <Text className="text-sm text-purple-400">Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            className="bg-purple-600 py-3 rounded-lg items-center mt-4"
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold">
              {loading ? 'Logging in...' : 'Login'}
            </Text>
          </TouchableOpacity>

          {/* Signup */}
          <View className="mt-6 items-center">
            <Text className="text-gray-400">
              Don't have an account?{' '}
              <Text
                onPress={() => navigation.navigate('Signup')}
                className="text-purple-400 font-medium"
              >
                Sign Up
              </Text>
            </Text>
          </View>
        </Animated.View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default Login;

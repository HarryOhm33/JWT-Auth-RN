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

const Signup = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { signup, loading } = useAuth();

  const handleSubmit = async () => {
    if (password !== confirmPassword) {
      Alert.alert('Error', "Passwords don't match!");
      return;
    }

    await signup(name, email, password);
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
          <View className="items-center mb-8">
            <Text className="text-3xl font-bold text-white mb-2">
              Create Account
            </Text>
            <Text className="text-gray-400">
              Join us and start your journey
            </Text>
          </View>

          <View className="space-y-4">
            <View className="flex-row items-center bg-gray-700 rounded-lg border border-gray-600 px-3">
              <Icon name="person" size={20} color="#6b7280" />
              <TextInput
                className="flex-1 py-3 px-2 text-white"
                placeholder="Full Name"
                placeholderTextColor="#9ca3af"
                value={name}
                onChangeText={setName}
              />
            </View>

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

            <View className="flex-row items-center bg-gray-700 rounded-lg border border-gray-600 px-3">
              <Icon name="lock" size={20} color="#6b7280" />
              <TextInput
                className="flex-1 py-3 px-2 text-white"
                placeholder="Confirm Password"
                placeholderTextColor="#9ca3af"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Icon
                  name={showConfirmPassword ? 'visibility-off' : 'visibility'}
                  size={20}
                  color="#6b7280"
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleSubmit}
            disabled={loading}
            className="bg-purple-600 py-3 rounded-lg items-center mt-6"
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold">
              {loading ? 'Signing up...' : 'Sign Up'}
            </Text>
          </TouchableOpacity>

          <View className="mt-6 items-center">
            <Text className="text-gray-400">
              Already have an account?{' '}
              <Text
                onPress={() => navigation.navigate('Login')}
                className="text-purple-400 font-medium"
              >
                Log In
              </Text>
            </Text>
          </View>
        </Animated.View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default Signup;

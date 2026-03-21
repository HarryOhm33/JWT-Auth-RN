import React, { useState, useEffect } from 'react';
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

const ResetPassword = ({ navigation, route }) => {
  const { resetPassword, loading, user } = useAuth();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { token, email } = route.params || {};

  useEffect(() => {
    if (user) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Dashboard' }],
      });
    }

    if (!token || !email) {
      Alert.alert('Error', 'Invalid password reset link');
      navigation.navigate('ForgotPassword');
    }
  }, [token, email, user, navigation]);

  const handleSubmit = async () => {
    if (!password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    const res = await resetPassword(token, email, password);

    if (res) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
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
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="flex-row items-center mb-6"
          >
            <Icon name="arrow-back" size={20} color="#c084fc" />
            <Text className="text-purple-400 ml-2">Back to Login</Text>
          </TouchableOpacity>

          <View className="items-center mb-8">
            <View className="w-16 h-16 bg-purple-600 rounded-full items-center justify-center mb-4">
              <Icon name="lock" size={32} color="white" />
            </View>
            <Text className="text-3xl font-bold text-white mb-2">
              Reset Password
            </Text>
            <Text className="text-gray-400 text-center">
              Create a new password for your account
            </Text>
          </View>

          <View className="space-y-4">
            <View className="flex-row items-center bg-gray-700 rounded-lg border border-gray-600 px-3">
              <Icon name="lock" size={20} color="#6b7280" />
              <TextInput
                className="flex-1 py-3 px-2 text-white"
                placeholder="New Password"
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
              {loading ? 'Resetting...' : 'Reset Password'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default ResetPassword;

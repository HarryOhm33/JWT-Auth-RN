import React, { useEffect, useState } from 'react';
import { View, Text, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useAuth } from '../contexts/AuthContext';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Verify = ({ navigation, route }) => {
  const { verify } = useAuth();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const { token, email } = route.params || {};

  useEffect(() => {
    if (!token || !email) {
      setMessage('Invalid verification link');
      setIsSuccess(false);
      setLoading(false);
      setTimeout(() => navigation.navigate('Signup'), 3000);
      return;
    }

    const verifyAccount = async () => {
      try {
        const res = await verify(token, email);

        if (res.data.success) {
          setMessage(res.data.message || 'Account verified successfully!');
          setIsSuccess(true);
          setTimeout(() => navigation.navigate('Login'), 3000);
        } else {
          setMessage(
            res.data.message || 'Verification failed. Please try again.',
          );
          setIsSuccess(false);
          setTimeout(() => navigation.navigate('Signup'), 3000);
        }
      } catch (error) {
        setMessage(error.response?.data?.message || 'Verification failed.');
        setIsSuccess(false);
        setTimeout(() => navigation.navigate('Signup'), 3000);
      } finally {
        setLoading(false);
      }
    };

    if (token && email) {
      verifyAccount();
    } else {
      setMessage('Invalid verification link');
      setIsSuccess(false);
      setLoading(false);
      setTimeout(() => navigation.navigate('Signup'), 3000);
    }
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        className="p-4"
      >
        <Animated.View
          entering={FadeInUp.duration(500)}
          className="bg-gray-800 p-6 rounded-xl w-full"
        >
          {loading ? (
            <View className="items-center py-8">
              <Animated.View entering={FadeIn} className="mb-4">
                <Icon name="refresh" size={48} color="#8b5cf6" />
              </Animated.View>
              <Text className="text-xl font-semibold text-white mb-2">
                Verifying your account
              </Text>
              <Text className="text-gray-400 text-center">
                Please wait while we confirm your details
              </Text>
            </View>
          ) : (
            <Animated.View
              entering={FadeIn.delay(200)}
              className="items-center py-4"
            >
              <View
                className={`w-16 h-16 rounded-full items-center justify-center mb-4 ${
                  isSuccess ? 'bg-green-500/20' : 'bg-red-500/20'
                }`}
              >
                {isSuccess ? (
                  <Icon name="check-circle" size={32} color="#4ade80" />
                ) : (
                  <Icon name="error" size={32} color="#ef4444" />
                )}
              </View>
              <Text
                className={`text-xl font-semibold mb-2 ${
                  isSuccess ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {isSuccess ? 'Verification Successful!' : 'Verification Failed'}
              </Text>
              <Text className="text-gray-300 text-center mb-4">{message}</Text>
              <Text className="text-gray-500 text-sm">
                Redirecting you to {isSuccess ? 'login' : 'signup'} page...
              </Text>
            </Animated.View>
          )}
        </Animated.View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default Verify;

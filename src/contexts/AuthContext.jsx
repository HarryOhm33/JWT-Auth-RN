import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import * as Keychain from 'react-native-keychain';
import Toast from 'react-native-toast-message';
import { Linking } from 'react-native';
import Config from 'react-native-config';

// const backendURL = 'http://10.89.46.11:8001'; // For local network (replace with your machine's IP)
// const backendURL = 'http://10.0.2.2:8001'; // For Android emulator
const backendURL = Config.BACKEND_URL; // For production (Render) - 🔥 UPDATE THIS WITH YOUR RENDER URL

const AuthContext = createContext();

const AuthProviderContent = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDeepLinking, setIsDeepLinking] = useState(false);

  // 🔥 Handle deep links (cold + runtime)
  useEffect(() => {
    const handleDeepLink = event => {
      const url = event.url;

      if (url.includes('verify') || url.includes('reset-password')) {
        setIsDeepLinking(true);
      }
    };

    // Cold start
    Linking.getInitialURL().then(url => {
      if (url?.includes('verify') || url?.includes('reset-password')) {
        setIsDeepLinking(true);
      }
    });

    // Runtime
    const sub = Linking.addEventListener('url', handleDeepLink);

    return () => sub.remove();
  }, []);

  // 🔥 Check session (skip during deep linking)
  useEffect(() => {
    const checkSession = async () => {
      try {
        if (isDeepLinking) {
          setLoading(false);
          return;
        }

        const credentials = await Keychain.getGenericPassword();

        if (credentials) {
          const token = credentials.password;

          const res = await axios.post(
            `${backendURL}/api/auth/verify-session`,
            {},
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          setUser(res.data.user);
        }
      } catch (err) {
        await Keychain.resetGenericPassword();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, [isDeepLinking]);

  // ✅ SIGNUP
  const signup = async (name, email, password) => {
    try {
      setLoading(true);

      const res = await axios.post(`${backendURL}/api/auth/signup-mobile`, {
        name,
        email,
        password,
      });

      Toast.show({
        type: 'success',
        text1: res.data.message || 'Signup successful',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: error.response?.data?.message || 'Signup failed',
      });
    } finally {
      setLoading(false);
    }
  };

  // ✅ VERIFY
  const verify = async (token, email) => {
    const res = await axios.post(`${backendURL}/api/auth/verify`, {
      token,
      email,
    });
    return res;
  };

  // ✅ LOGIN
  const login = async (email, password) => {
    try {
      setLoading(true);

      const res = await axios.post(`${backendURL}/api/auth/login`, {
        email,
        password,
      });

      if (res.data.success) {
        await Keychain.setGenericPassword('token', res.data.token);
        setUser(res.data.user);

        Toast.show({
          type: 'success',
          text1: 'Login successful',
        });

        return true; // ✅ ADD THIS
      }

      return false;
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: error.response?.data?.message || 'Login failed',
      });

      return false;
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOGOUT
  const logout = async () => {
    try {
      const credentials = await Keychain.getGenericPassword();
      const token = credentials?.password;

      if (token) {
        const res = await axios.post(
          `${backendURL}/api/auth/logout`,
          {},
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        if (res.data.success) {
          await Keychain.resetGenericPassword();
          setUser(null);

          Toast.show({
            type: 'info',
            text1: 'Logged out',
          });

          return true;
        }
      }
    } catch (error) {
      await Keychain.resetGenericPassword();
      setUser(null);
      Toast.show({
        type: 'error',
        text1: error.response?.data?.message || 'Logout failed',
      });
      return false;
    }
  };

  // ✅ FORGOT PASSWORD
  const forgotPassword = async email => {
    try {
      const res = await axios.post(`${backendURL}/api/auth/forgot-password`, {
        email,
      });

      Toast.show({
        type: 'success',
        text1: res.data.message,
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: error.response?.data?.message,
      });
    }
  };

  // ✅ RESET PASSWORD
  const resetPassword = async (token, email, newPassword) => {
    try {
      const res = await axios.post(`${backendURL}/api/auth/reset-password`, {
        token,
        email,
        newPassword,
      });

      Toast.show({
        type: 'success',
        text1: res.data.message,
      });
      return true;
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: error.response?.data?.message,
      });
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isDeepLinking,
        signup,
        login,
        logout,
        forgotPassword,
        resetPassword,
        verify,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const AuthProvider = ({ children }) => (
  <AuthProviderContent>{children}</AuthProviderContent>
);

export const useAuth = () => useContext(AuthContext);

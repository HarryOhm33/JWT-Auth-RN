import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import * as Keychain from 'react-native-keychain';
import Toast from 'react-native-toast-message';

// ⚠️ Replace with your backend URL
// const backendURL = 'http://10.0.2.2:8001';
const backendURL = 'http://10.90.232.189:8001';

const AuthContext = createContext();

const AuthProviderContent = ({ children }) => {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔥 Verify session on app start
  useEffect(() => {
    const checkSession = async () => {
      try {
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

          console.log(res.data.user);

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
  }, []);

  // ✅ SIGNUP
  const signup = async (name, email, password) => {
    try {
      setLoading(true);

      const res = await axios.post(`${backendURL}/api/auth/signup`, {
        name,
        email,
        password,
      });

      Toast.show({
        type: 'success',
        text1: res.data.message || 'Signup successful',
      });

      navigation.navigate('Login');
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: error.response?.data?.message || 'Signup failed',
      });
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOGIN
  const login = async (email, password) => {
    try {
      setLoading(true);

      console.log('Attempting login with:', { email, password });

      const res = await axios.post(`${backendURL}/api/auth/login`, {
        email,
        password,
      });

      if (res.data.token) {
        // 🔐 Store token securely
        await Keychain.setGenericPassword('token', res.data.token);

        setUser(res.data.user);

        Toast.show({
          type: 'success',
          text1: 'Login successful',
        });

        // navigation.navigate('Home');
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: error.response?.data?.message || 'Login failed',
      });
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
        await axios.post(
          `${backendURL}/api/auth/logout`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }

      // 🔥 Always clear local session
      await Keychain.resetGenericPassword();
      setUser(null);

      Toast.show({
        type: 'info',
        text1: 'Logged out',
      });

      navigation.navigate('Home');
    } catch (error) {
      console.log(error);

      // 🔥 STILL logout locally even if API fails
      await Keychain.resetGenericPassword();
      setUser(null);

      Toast.show({
        type: 'error',
        text1: 'Logout failed (local logout done)',
      });
    }
  };

  // ✅ FORGOT PASSWORD
  const forgotPassword = async email => {
    try {
      setLoading(true);

      const res = await axios.post(`${backendURL}/api/auth/forgot-password`, {
        email,
      });

      Toast.show({
        type: 'success',
        text1: res.data.message || 'Reset link sent',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: error.response?.data?.message || 'Failed',
      });
    } finally {
      setLoading(false);
    }
  };

  // ✅ RESET PASSWORD
  const resetPassword = async (token, email, newPassword) => {
    try {
      setLoading(true);

      const res = await axios.post(`${backendURL}/api/auth/reset-password`, {
        token,
        email,
        newPassword,
      });

      Toast.show({
        type: 'success',
        text1: res.data.message || 'Password reset',
      });

      navigation.navigate('Login');
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: error.response?.data?.message || 'Reset failed',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signup,
        login,
        logout,
        forgotPassword,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const AuthProvider = ({ children }) => {
  return <AuthProviderContent>{children}</AuthProviderContent>;
};

// 🔥 Hook
export const useAuth = () => useContext(AuthContext);

import './global.css';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Toast from 'react-native-toast-message';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';

// Screens
import Home from './src/screens/Home';
import Signup from './src/screens/Signup';
import Login from './src/screens/Login';
import Verify from './src/screens/Verify';
import Dashboard from './src/screens/Dashboard';
import ForgotPassword from './src/screens/ForgotPassword';
import ResetPassword from './src/screens/ResetPassword';
import Profile from './src/screens/Profile';

// Optional Navbar
import Navbar from './src/components/Navbar';

const Stack = createNativeStackNavigator();

//
// 🔐 AUTH STACK (Not logged in)
//
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      header: ({ navigation, route }) => (
        <Navbar navigation={navigation} currentRoute={route.name} />
      ),
    }}
  >
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="Login" component={Login} />
    <Stack.Screen name="Signup" component={Signup} />
    <Stack.Screen name="Verify" component={Verify} />
    <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
    <Stack.Screen name="ResetPassword" component={ResetPassword} />
  </Stack.Navigator>
);

//
// 🔓 APP STACK (Logged in)
//
const AppStack = () => (
  <Stack.Navigator
    screenOptions={{
      header: ({ navigation, route }) => (
        <Navbar navigation={navigation} currentRoute={route.name} />
      ),
    }}
  >
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="Dashboard" component={Dashboard} />
    <Stack.Screen name="Profile" component={Profile} />
  </Stack.Navigator>
);

//
// 🧠 ROOT NAVIGATION LOGIC
//
const RootNavigator = () => {
  const { user, loading } = useAuth();

  // 🔄 Show loader while checking session
  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  // 🔀 Switch navigation based on auth
  return user ? <AppStack /> : <AuthStack />;
};

//
// 🚀 MAIN APP
//
const App = () => {
  return (
    <>
      <NavigationContainer>
        <AuthProvider>
          <RootNavigator />
        </AuthProvider>
      </NavigationContainer>
      <Toast />
    </>
  );
};

export default App;
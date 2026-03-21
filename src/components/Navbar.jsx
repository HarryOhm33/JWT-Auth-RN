import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Navbar = ({ navigation, currentRoute }) => {
  const { user, logout, loading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    closeMobileMenu();
  };

  const handleNavigation = screen => {
    navigation.navigate(screen);
    closeMobileMenu();
  };

  // Navigation items based on authentication state
  const getNavItems = () => {
    if (loading) {
      return [{ screen: 'Home', label: 'Home', icon: 'home' }];
    }

    if (user) {
      return [
        { screen: 'Home', label: 'Home', icon: 'home' },
        { screen: 'Dashboard', label: 'Dashboard', icon: 'dashboard' },
        { screen: 'Profile', label: 'Profile', icon: 'person' },
      ];
    }

    return [
      { screen: 'Home', label: 'Home', icon: 'home' },
      { screen: 'Signup', label: 'Signup', icon: 'person-add' },
      { screen: 'Login', label: 'Login', icon: 'login' },
    ];
  };

  const navItems = getNavItems();

  const isActive = screen => {
    return currentRoute === screen;
  };

  return (
    <>
      <SafeAreaView className="bg-gray-800">
        <StatusBar barStyle="light-content" backgroundColor="#1f2937" />
        <View className="border-b border-gray-700">
          <View className="flex-row justify-between items-center h-16 px-4">
            {/* Logo/Brand */}
            <TouchableOpacity
              onPress={() => navigation.navigate('Home')}
              activeOpacity={0.7}
            >
              <Text className="text-xl font-bold">
                <Text className="text-purple-500">Auth</Text>
                <Text className="text-indigo-500">App</Text>
              </Text>
            </TouchableOpacity>

            {/* Mobile menu button */}
            <TouchableOpacity
              onPress={toggleMobileMenu}
              className="p-2 rounded-md"
              activeOpacity={0.7}
            >
              <Icon
                name={isMobileMenuOpen ? 'close' : 'menu'}
                size={24}
                color="#9ca3af"
              />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      {/* Mobile Navigation Modal */}
      <Modal
        visible={isMobileMenuOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={closeMobileMenu}
      >
        <TouchableOpacity
          style={{ flex: 1 }}
          activeOpacity={1}
          onPress={closeMobileMenu}
        >
          <View className="flex-1 bg-black/50">
            <Animated.View
              entering={FadeInDown.duration(200)}
              exiting={FadeOut.duration(200)}
              className="absolute top-16 right-2 bg-gray-800 border border-gray-700 rounded-lg w-48 overflow-hidden shadow-lg"
            >
              {navItems.map(item => (
                <TouchableOpacity
                  key={item.screen}
                  onPress={() => handleNavigation(item.screen)}
                  className={`flex-row items-center px-4 py-3 ${
                    isActive(item.screen) ? 'bg-gray-900' : ''
                  }`}
                  activeOpacity={0.7}
                >
                  <Icon
                    name={item.icon}
                    size={20}
                    color={isActive(item.screen) ? 'white' : '#9ca3af'}
                  />
                  <Text
                    className={`ml-3 ${
                      isActive(item.screen) ? 'text-white' : 'text-gray-300'
                    }`}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}

              {/* Show logout button only when user is authenticated and not loading */}
              {user && !loading && (
                <TouchableOpacity
                  onPress={handleLogout}
                  className="flex-row items-center px-4 py-3 border-t border-gray-700"
                  activeOpacity={0.7}
                >
                  <Icon name="logout" size={20} color="#ef4444" />
                  <Text className="ml-3 text-red-400">Logout</Text>
                </TouchableOpacity>
              )}

              {/* Show loading indicator during authentication */}
              {loading && (
                <View className="flex-row items-center px-4 py-3 border-t border-gray-700">
                  <Icon name="refresh" size={20} color="#9ca3af" />
                  <Text className="ml-3 text-gray-400">Authenticating...</Text>
                </View>
              )}
            </Animated.View>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

export default Navbar;

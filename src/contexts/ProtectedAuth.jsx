import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { useAuth } from "./AuthContext";
import { useNavigation } from "@react-navigation/native";

const ProtectedAuth = ({ children }) => {
  const { user, loading } = useAuth();
  const navigation = useNavigation(); // ⭐ FIX

  useEffect(() => {
    if (!loading && !user) {
      const timer = setTimeout(() => {
        navigation.replace("Login"); // now works ✅
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [loading, user]);

  if (loading) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View>
        <Text>Access Denied</Text>
        <Text>Redirecting...</Text>
      </View>
    );
  }

  return children;
};

export default ProtectedAuth;
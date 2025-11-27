import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function OAuthRedirect() {
  useEffect(() => {
    router.replace("/(tabs)/home");
  }, []);

  return (
    <View className="items-center justify-center flex-1 bg-white dark:bg-black">
      <ActivityIndicator size="large" />
      <Text className="mt-4 text-xl font-semibold text-gray-700 dark:text-gray-200">
        Signing in...
      </Text>
    </View>
  );
}

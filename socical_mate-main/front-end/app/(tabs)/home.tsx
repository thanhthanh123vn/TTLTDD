// app/home.tsx
import logo from "@/assets/images/logo.png";
import Button from "@/components/button";
import GradientBackground from "@/components/gradientBackground";
import { useAuthStore } from "@/store/useAuthStore";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image, Text, View } from "react-native";

export default function Home() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <GradientBackground>
      <View className="items-center justify-center flex-1">
        <View className="flex-row justify-between w-[85%]">
          <View className="">
            <Image source={logo} style={{ width: 191, height: 30 }} />
          </View>
          <View className="flex-row justify-around w-[80px]">
            <Feather name="search" size={26} color="black" />
            <Ionicons name="notifications-outline" size={26} color="black" />
          </View>
        </View>
        <View className="w-full h-[49rem] justify-center items-center">
          <Text className="text-2xl">Home</Text>

          {/* hiện thị trạng thái đăng nhập để test */}
          {user && (
            <View>
              <Image
                source={{ uri: user.avatar }}
                style={{ width: 50, height: 50 }}
                className="rounded-full"
              />
              <Text className="text-3xl">name: {user.username}</Text>
              <Text className="text-2xl">email: {user.email}</Text>
              <View>
                <Button title="log out" onPress={logout} />
              </View>
            </View>
          )}
        </View>
      </View>
    </GradientBackground>
  );
}

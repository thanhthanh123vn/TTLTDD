import logo from "@/assets/images/logo.png";
import AlertModal from "@/components/alertModal";
import Button from "@/components/button";
import GoogleLoginButton from "@/components/googleLoginButton";
import GradientBackground from "@/components/gradientBackground";
import InputForm from "@/components/inputForm";
import { useAuthStore } from "@/store/useAuthStore";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Image, Text, View } from "react-native";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertConfig, setAlertConfig] = useState({
    title: "",
    message: "",
    type: "error" as "success" | "error" | "warning" | "info",
  });

  const handleSignIn = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await login(email, password);

      router.replace("/(tabs)/home");
    } catch (error: any) {
      // Hiển thị alert khi đăng nhập thất bại
      setAlertConfig({
        title: "Sign In Failed",
        message: "Invalid email or password. Please try again.",
        type: "error",
      });
      setAlertVisible(true);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GradientBackground>
      <View className="items-center justify-center flex-1">
        <View className="items-center justify-center">
          <View className="w-[300.03px] h-[47.17px] mb-[120px]">
            <Image source={logo} style={{ width: 300.03, height: 47.17 }} />
          </View>
          <View className="mb-[40px] self-start">
            <Text className="text-2xl">Sign In</Text>
          </View>
          <View className="w-[321px] gap-y-[25px]">
            <View>
              <InputForm
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
              />
            </View>
            <View>
              <InputForm
                label="Password"
                placeholder="Enter password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
          </View>

          <View className="w-[321px] mt-[35px]">
            <Button title="Sign In" onPress={handleSignIn} />
          </View>
          <View className="self-end mt-[6px]">
            <Text className="text-xl underline">Forgot password?</Text>
          </View>
          <View className="flex-row items-center mt-[40px] w-[321px]">
            <View className="flex-1 h-[1px] bg-gray-500" />
            <Text className="mx-3 text-xl">Or SignIn With</Text>
            <View className="flex-1 h-[1px] bg-gray-500" />
          </View>
          <View className="w-[321px] mt-[27px]">
            <GoogleLoginButton />
          </View>
          <View className="flex-row mt-[32px]">
            <Text className="text-xl">Don't have an Account?</Text>
            <Link href={"/(auth)/signUp"}>
              <Text className="text-xl" style={{ color: "#00ADEF" }}>
                Sign up
              </Text>
            </Link>
          </View>
        </View>
      </View>
      {/* Alert Modal */}
      <AlertModal
        visible={alertVisible}
        title={alertConfig.title}
        message={alertConfig.message}
        type={alertConfig.type}
        onClose={() => setAlertVisible(false)}
      />
    </GradientBackground>
  );
}

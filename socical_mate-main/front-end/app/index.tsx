import { router } from "expo-router";
import { Image, View } from "react-native";
import intro from "../assets/images/intro.png";
import logo from "../assets/images/logo.png";
import Button from "../components/button";
import GradientBackground from "../components/gradientBackground";

export default function Intro() {
  const handleLetStated = () => {
    router.replace("/(auth)/signIn");
  };

  return (
    <GradientBackground>
      <View className="items-center justify-center flex-1 ">
        <View className="w-[300.03px] h-[554.96px] items-center justify-center flex-1 border-black">
          <View className="h-[285.79px] w-[284.6px]">
            <Image source={intro} style={{ height: 285.79, width: 284.6 }} />
          </View>
          <View className="mt-[107px] w-[300.03px] h-[47.17px]">
            <Image source={logo} style={{ width: 300.03, height: 47.17 }} />
          </View>
          <View className="mt-[107px] w-[300.03px]">
            <Button title="Let Get Started" onPress={handleLetStated} />
          </View>
        </View>
      </View>
    </GradientBackground>
  );
}

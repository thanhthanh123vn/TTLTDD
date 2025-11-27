// googleLoginButton.tsx
import logo_google from "@/assets/images/logo-google.png";
import { useAuthStore } from "@/store/useAuthStore"; // Import store
import { makeRedirectUri } from "expo-auth-session";
import * as Google from "expo-auth-session/providers/google";
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useEffect, useState } from "react";
import { Alert, Image, Platform, Text, TouchableOpacity } from "react-native";

// Khởi chạy trình duyệt (bắt buộc cho Expo)
WebBrowser.maybeCompleteAuthSession();

const androidRedirectUri = "com.khac123.socialmate:/authredirect";

const webRedirectUri = makeRedirectUri();

const redirectUri =
  Platform.OS === "android" ? androidRedirectUri : webRedirectUri;

export default function GoogleLoginButton() {
  const [isLoading, setIsLoading] = useState(false);
  const googleLogin = useAuthStore((state) => state.googleLogin);

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    clientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    redirectUri: redirectUri,
  });

  useEffect(() => {
    const handleGoogleResponse = async () => {
      if (isLoading) return;
      if (response?.type === "success") {
        setIsLoading(true);
        // Dòng này giờ sẽ hoạt động vì 'useIdTokenAuthRequest' trả về id_token
        const { id_token } = response.params;
        try {
          // 1. Gọi action từ store
          console.log("call handle");
          await googleLogin(id_token);
          // 2. Đăng nhập thành công, điều hướng
          router.replace("/(tabs)/home");
        } catch (error) {
          console.error("Lỗi khi đăng nhập Google:", error);
          Alert.alert("Sign In Failed", "An error occurred. Please try again.");
          setIsLoading(false);
        }
      } else if (response?.type === "error") {
        console.error("Lỗi Google Auth:", response.error);
        Alert.alert(
          "Sign In Failed",
          "Google authentication was canceled or failed."
        );
        setIsLoading(false);
      }
    };

    handleGoogleResponse();
  }, [response]);

  // Hàm xử lý khi nhấn nút
  const handleSignInWithGoogle = async () => {
    if (isLoading) return;
    await promptAsync();
  };

  return (
    <TouchableOpacity
      className="flex-row items-center justify-center px-8 py-3 border rounded-lg"
      activeOpacity={0.8}
      onPress={handleSignInWithGoogle}
      disabled={!request || isLoading} // Vô hiệu hóa khi đang tải
    >
      <Image source={logo_google} style={{ width: 23, height: 23 }} />
      <Text className="ml-2 text-xl">
        {isLoading ? "Signing in..." : "Google"}
      </Text>
    </TouchableOpacity>
  );
}

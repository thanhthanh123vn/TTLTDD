import { useAuthStore } from "@/store/useAuthStore"; // Đảm bảo đường dẫn đúng
import { SplashScreen, Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import "../global.css";

// Giữ Splash Screen hiển thị cho đến khi chúng ta sẵn sàng
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { isLoading, isAuthenticated, checkAuth } = useAuthStore();
  const router = useRouter();
  const segments = useSegments(); // Lấy route hiện tại

  // 1. Chạy kiểm tra xác thực khi layout được mount
  useEffect(() => {
    checkAuth();
  }, []);

  // 2. Xử lý điều hướng và ẩn Splash Screen
  useEffect(() => {
    // Chờ cho đến khi checkAuth() hoàn tất
    if (isLoading) {
      return;
    }

    // Ẩn Splash Screen khi đã có kết quả checkAuth
    SplashScreen.hideAsync();

    // Kiểm tra xem route hiện tại có nằm trong group (auth) không
    const inAuthGroup = segments[0] === "(auth)";

    // Kiểm tra xem route hiện tại có nằm trong group (tabs) không
    const inTabsGroup = segments[0] === "(tabs)";

    if (isAuthenticated && !inTabsGroup) {
      // Đã đăng nhập nhưng không ở trong (tabs), điều hướng về home
      router.replace("/(tabs)/home");
    } else if (!isAuthenticated && !inAuthGroup) {
      // Chưa đăng nhập và không ở trong (auth),
      // điều hướng về trang intro (index)
      router.replace("/");
    }
    // Các trường hợp khác:
    // - Đã đăng nhập và đang ở (tabs) -> không làm gì
    // - Chưa đăng nhập và đang ở (auth) -> không làm gì
    // - Chưa đăng nhập và đang ở index (intro) -> không làm gì
  }, [isLoading, isAuthenticated, segments, router]);

  // Luôn render <Stack> để Expo Router hoạt động
  // Logic useEffect ở trên sẽ xử lý điều hướng
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="authredirect" options={{ headerShown: false }} />
    </Stack>
  );
}

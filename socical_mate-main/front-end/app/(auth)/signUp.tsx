import { register, verifyOtp } from "@/api/authApi"; // Import API
import logo from "@/assets/images/logo.png";
import AlertModal from "@/components/alertModal"; // Giả định bạn có component này
import Button from "@/components/button";
import GoogleLoginButton from "@/components/googleLoginButton";
import GradientBackground from "@/components/gradientBackground";
import InputForm from "@/components/inputForm";
import OtpModal from "@/components/otpModal"; // Import modal OTP
import { Link } from "expo-router";
import { useState } from "react";
import { Image, Text, View } from "react-native";

// Hàm helper để validate email
const validateEmail = (email: string) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
};

export default function SignUp() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false); // State cho lúc verify OTP

  // State cho AlertModal
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertConfig, setAlertConfig] = useState({
    title: "",
    message: "",
    type: "error" as "success" | "error" | "warning" | "info",
  });

  // State cho OTP Modal
  const [isOtpModalVisible, setOtpModalVisible] = useState(false);

  // Hàm hiển thị alert
  const showAlert = (
    title: string,
    message: string,

    type: "error" | "success" = "error"
  ) => {
    setAlertConfig({ title, message, type });
    setAlertVisible(true);
  };

  // 1. Xử lý đăng ký
  const handleSignUp = async () => {
    if (isLoading) return;

    // --- Validation ---
    if (!username || !email || !password || !confirmPassword) {
      showAlert("Missing Fields", "Please fill in all fields.");
      return;
    }
    if (username.length < 6) {
      showAlert(
        "Invalid Username",
        "Username must be at least 6 characters long."
      );
      return;
    }
    if (!validateEmail(email)) {
      showAlert("Invalid Email", "Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      showAlert(
        "Invalid Password",
        "Password must be at least 6 characters long."
      );
      return;
    }
    if (password !== confirmPassword) {
      showAlert("Password Mismatch", "Passwords do not match.");
      return;
    }
    // --- Hết Validation ---

    setIsLoading(true);
    try {
      // Gọi API register
      await register(username, password, email);

      // Nếu thành công, mở OTP modal
      setOtpModalVisible(true);
    } catch (error: any) {
      // Xử lý lỗi từ server (ví dụ: email đã tồn tại)
      console.log(error);
      const message =
        error.response?.data?.message ||
        "Registration failed. Please try again.";
      showAlert("Registration Error", message);
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Xử lý Verify OTP
  const handleVerifyOtp = async (otp: string) => {
    if (isVerifying) return;
    if (otp.length !== 6) {
      showAlert("Invalid OTP", "OTP must be 6 digits.", "error");
      return;
    }

    setIsVerifying(true);
    try {
      // Gọi API verify
      await verifyOtp(otp);

      // Nếu thành công:
      setOtpModalVisible(false); // Đóng modal
      showAlert(
        "Success!",
        "Your account has been verified. Please sign in.",
        "success"
      );
    } catch (error: any) {
      // Xử lý lỗi (ví dụ: OTP sai)
      const message =
        error.response?.data?.message || "Invalid OTP. Please try again.";
      // Hiển thị lỗi ngay trên AlertModal, modal OTP vẫn mở
      showAlert("Verification Failed", message);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <GradientBackground>
      <View className="items-center justify-center flex-1">
        <View className="items-center justify-center">
          <View className="mb-[40px]">
            <Image source={logo} style={{ width: 300.03, height: 47.17 }} />
          </View>

          <View className="mb-[40px] self-start">
            <Text className="text-2xl">Sign Up</Text>
          </View>
          <View className="w-[321px] gap-y-[25px]">
            <View>
              <InputForm
                label="Full Name"
                placeholder="Enter your name (min 6 chars)"
                value={username}
                onChangeText={setUsername}
              />
            </View>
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
                placeholder="Enter password (min 6 chars)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry // Ẩn password
              />
            </View>
            <View>
              <InputForm
                label="Confirm Password"
                placeholder="Enter password again"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry // Ẩn password
              />
            </View>
          </View>

          <View className="w-[321px] mt-[35px]">
            <Button
              title={isLoading ? "Signing Up..." : "Sign Up"}
              onPress={handleSignUp}
            />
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
            <Text className="text-xl">You have an Account?</Text>
            <Link href={"/(auth)/signIn"}>
              <Text className="text-xl" style={{ color: "#00ADEF" }}>
                {" "}
                Sign in
              </Text>
            </Link>
          </View>
        </View>
      </View>

      {/* Modals */}
      <AlertModal
        visible={alertVisible}
        title={alertConfig.title}
        message={alertConfig.message}
        type={alertConfig.type}
        onClose={() => setAlertVisible(false)}
      />

      <OtpModal
        visible={isOtpModalVisible}
        isVerifying={isVerifying}
        onVerify={handleVerifyOtp}
        onClose={() => setOtpModalVisible(false)}
      />
    </GradientBackground>
  );
}

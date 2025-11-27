import React, { useState } from "react";
import {
  Modal,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Button from "./button";

interface OtpModalProps {
  visible: boolean;
  isVerifying: boolean;
  onVerify: (otp: string) => void;
  onClose: () => void;
}

export default function OtpModal({
  visible,
  isVerifying,
  onVerify,
  onClose,
}: OtpModalProps) {
  const [otp, setOtp] = useState("");

  const handleVerifyClick = () => {
    onVerify(otp);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Background overlay */}
      <Pressable
        onPress={onClose} // Bấm ra ngoài để đóng
        className="items-center justify-center flex-1 bg-black/50"
      >
        {/* Modal content */}
        {/* Thêm `onPress={() => {}}` để khi bấm vào content thì modal không bị đóng */}
        <Pressable className="w-11/12 max-w-sm p-6 bg-white rounded-lg shadow-lg">
          <View>
            <Text className="text-2xl font-bold text-center">
              Verify Your Account
            </Text>
            <Text className="mt-2 text-base text-center text-gray-600">
              A 6-digit verification code has been sent to your email.
            </Text>

            <View className="my-6">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                Enter OTP Code
              </Text>
              <TextInput
                className="w-full p-3 text-lg text-center border border-gray-300 rounded-lg"
                placeholder="------"
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                onChangeText={setOtp}
                autoFocus={true} // Tự động focus vào input
              />
            </View>

            <Button
              title={isVerifying ? "Verifying..." : "Verify"}
              onPress={handleVerifyClick}
            />

            <TouchableOpacity onPress={onClose} className="mt-4">
              <Text className="text-center text-gray-500">Cancel</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

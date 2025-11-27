import Button from "@/components/button";
import React from "react";
import { Animated, Modal, Text, View } from "react-native";

interface AlertModalProps {
  visible: boolean;
  title?: string;
  message: string;
  onClose: () => void;
  type?: "success" | "error" | "warning" | "info";
}

const AlertModal: React.FC<AlertModalProps> = ({
  visible,
  title,
  message,
  onClose,
  type = "error",
}) => {
  const scaleValue = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.spring(scaleValue, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }).start();
    } else {
      scaleValue.setValue(0);
    }
  }, [visible]);

  const getIconAndColor = () => {
    switch (type) {
      case "success":
        return { icon: "✓", bgClass: "bg-green-500" };
      case "error":
        return { icon: "✕", bgClass: "bg-red-500" };
      case "warning":
        return { icon: "⚠", bgClass: "bg-orange-500" };
      case "info":
        return { icon: "ℹ", bgClass: "bg-blue-500" };
      default:
        return { icon: "✕", bgClass: "bg-red-500" };
    }
  };

  const { icon, bgClass } = getIconAndColor();

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="items-center justify-center flex-1 bg-black/50">
        <Animated.View
          className="bg-white rounded-[20px] p-6 items-center w-[85%] max-w-[350px] shadow-lg"
          style={{ transform: [{ scale: scaleValue }] }}
        >
          <View className="flex-row w-full">
            <View
              className={`w-[26px] h-[26px] rounded-full justify-center items-center mb-4 ${bgClass}`}
            >
              <Text className="text-[12px] text-white">{icon}</Text>
            </View>

            {title && (
              <View className="ml-3">
                <Text className="text-xl font-bold mb-2.5 text-center text-gray-800">
                  {title}
                </Text>
              </View>
            )}
          </View>

          <Text className="text-base text-center mb-5 text-gray-600 leading-[22px]">
            {message}
          </Text>

          <Button title="ok" onPress={onClose}></Button>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default AlertModal;

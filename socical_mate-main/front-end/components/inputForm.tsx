import React from "react";
import { Text, TextInput, View } from "react-native";

interface InputFormProps {
  label: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  value?: string;
  onChangeText?: (text: string) => void;
}

export default function InputForm({
  label,
  placeholder,
  secureTextEntry = false,
  value,
  onChangeText,
}: InputFormProps) {
  return (
    <View className="relative w-full mb-4">
      {/* TextInput */}
      <TextInput
        className="px-4 pt-4 pb-3 text-base text-black border border-gray-400 rounded-md"
        placeholder={placeholder}
        placeholderTextColor="#6B7280"
        secureTextEntry={secureTextEntry}
        value={value}
        onChangeText={onChangeText}
      />

      {/* Label “nằm đè” lên border */}
      <Text className="absolute px-1 text-black bg-white left-3 -top-3">
        {label}
      </Text>
    </View>
  );
}

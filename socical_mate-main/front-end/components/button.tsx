import { Text, TouchableOpacity } from "react-native";

type ButtonProps = {
  title: string;
  onPress: () => void;
};

export default function Button({ title, onPress }: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="items-center px-8 py-3 rounded-lg bg-primary"
    >
      <Text className="text-xl text-white ">{title}</Text>
    </TouchableOpacity>
  );
}

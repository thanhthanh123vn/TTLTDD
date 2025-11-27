import { LinearGradient } from "expo-linear-gradient";

export default function GradientBackground({ children }) {
  return (
    <LinearGradient
      colors={["#D8F1FE", "#FFFFFF", "#FFFFFF", "#D8F1FE"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="flex-1"
    >
      {children}
    </LinearGradient>
  );
}

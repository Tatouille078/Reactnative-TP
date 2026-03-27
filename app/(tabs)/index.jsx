import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View>
      <Text>Accueil</Text>

      <Link href="/login">Login</Link>
      <Link href="/signup">Signup</Link>
    </View>
  );
}
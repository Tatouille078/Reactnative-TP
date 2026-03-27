import { View, Text } from "react-native";
import { Redirect } from "expo-router";
import { user } from "../../components/auth";

export default function Profile() {
  if (!user) return <Redirect href="/login" />;

  return (
    <View>
      <Text>Profil</Text>
      <Text>{user.email}</Text>
    </View>
  );
}
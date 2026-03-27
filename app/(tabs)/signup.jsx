import { View, Button, TextInput, Text } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { signup } from "../../components/auth";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View>
      <Text>Signup</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button
        title="Créer un compte"
        onPress={() => {
          signup(email, password);
          router.replace("/login");
        }}
      />
    </View>
  );
}
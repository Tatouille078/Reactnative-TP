import { View, Button, TextInput, Text } from "react-native";
import { useRouter } from "expo-router";
import { user, login } from "../../components/auth";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) {
    router.replace("/tasks");
    return null;
  }

  return (
    <View>
      <Text>Login</Text>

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

      {error ? <Text>{error}</Text> : null}

      <Button
        title="Se connecter"
        onPress={() => {
          const ok = login(email, password);
          if (ok) {
            router.replace("/tasks");
          } else {
            setError("Identifiants incorrects");
          }
        }}
      />
    </View>
  );
}
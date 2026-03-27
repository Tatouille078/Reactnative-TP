import { View, Text, TextInput, Button } from "react-native";
import { Redirect, useRouter } from "expo-router";
import { user, addTask } from "../../../components/auth";
import { useState } from "react";

export default function NewTask() {
  const router = useRouter();
  const [title, setTitle] = useState("");

  if (!user) return <Redirect href="/login" />;

  return (
    <View>
      <Text>Nouvelle tâche</Text>

      <TextInput
        placeholder="Titre de la tâche"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button
        title="Créer"
        onPress={() => {
          if (!title) return;

          addTask(title);
          setTitle("")
          router.replace("/tasks")
        }}
      />
    </View>
  );
}
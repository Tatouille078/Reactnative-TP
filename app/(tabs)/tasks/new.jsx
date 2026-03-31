import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";
import { Redirect, useRouter } from "expo-router";
import { user, addTask } from "../../../components/auth";
import { useState } from "react";

export default function NewTask() {
  const router = useRouter();
  const [title, setTitle] = useState("");

  if (!user) return <Redirect href="/login" />;

  const handleAddTask = () => {
    if (!title.trim()) return;

    addTask(user.email + " - " + title);
    setTitle("");
    router.replace("/tasks");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nouvelle tâche</Text>

      <TextInput
        placeholder="Titre de la tâche"
        placeholderTextColor="#999"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <Pressable style={styles.button} onPress={handleAddTask}>
        <Text style={styles.buttonText}>Créer</Text>
      </Pressable>

      {/* Retour */}
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>⬅ Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  back: {
    marginTop: 20,
    textAlign: "center",
    color: "#555",
  },
});
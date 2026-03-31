import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { Redirect, useRouter, useFocusEffect } from "expo-router";
import { user, getTasks } from "../../../components/auth";
import { useState, useCallback } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const router = useRouter();

  if (!user) return <Redirect href="/login" />;

  useFocusEffect(
    useCallback(() => {
      setTasks(getTasks());
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes tâches</Text>

      <ScrollView style={styles.list}>
        {tasks.length === 0 ? (
          <Text style={styles.empty}>Aucune tâche pour le moment</Text>
        ) : (
          tasks.map((t) => (
            <View key={t.id} style={styles.task}>
              <Text style={styles.taskText}>{t.title}</Text>
            </View>
          ))
        )}
      </ScrollView>

      {/* Boutons */}
      <View style={styles.actions}>
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push("/tasks/new")}
        >
          <Text style={styles.buttonText}>+ Nouvelle</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push("/profile")}
        >
          <Text style={styles.buttonText}>Profil</Text>
        </Pressable>

        <Pressable
          style={styles.logoutButton}
          onPress={() => router.push("/logout")}
        >
          <Text style={styles.buttonText}>Logout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    paddingTop: 24
  },
  list: {
    flex: 1,
  },
  task: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  taskText: {
    fontSize: 16,
  },
  empty: {
    textAlign: "center",
    color: "#888",
    marginTop: 20,
  },
  actions: {
    marginTop: 10,
    marginBottom: 32
  },
  primaryButton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  secondaryButton: {
    backgroundColor: "#34C759",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  logoutButton: {
    backgroundColor: "#FF3B30",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
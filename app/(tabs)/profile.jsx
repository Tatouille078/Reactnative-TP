import { View, Text, StyleSheet, Pressable } from "react-native";
import { Redirect, useRouter } from "expo-router";
import { user } from "../../components/auth";

export default function Profile() {
  const router = useRouter();

  if (!user) return <Redirect href="/login" />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      {/* Bouton retour */}
      <Pressable style={styles.button} onPress={() => router.push("/tasks")}>
        <Text style={styles.buttonText}>Retour aux tâches</Text>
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
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#eee",
  },
  label: {
    fontSize: 14,
    color: "#888",
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
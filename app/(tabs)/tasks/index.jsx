import { View, Text } from "react-native";
import { Redirect, Link, useFocusEffect } from "expo-router";
import { user, getTasks } from "../../../components/auth";
import { useState, useCallback } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);

  if (!user) return <Redirect href="/login" />;

  useFocusEffect(
    useCallback(() => {
      setTasks(getTasks())
    }, [])
  );

  return (
    <View>
      <Text>Mes tâches</Text>

      {tasks.map((t) => (
        <Text key={t.id}>- {t.title}</Text>
      ))}

      <Link href="/tasks/new">Nouvelle tâche</Link>
      <Link href="/profile">Profil</Link>
      <Link href="/logout">Logout</Link>
    </View>
  );
}
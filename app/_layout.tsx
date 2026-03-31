import { Stack } from 'expo-router';
 
 export default function Layout() {
   return (
     <Stack screenOptions={{headerShown: false}}>
       <Stack.Screen name="index" options={{ title: "Accueil" }} />
       <Stack.Screen name="about" options={{ title: "À propos" }} />
     </Stack>
   );
 }
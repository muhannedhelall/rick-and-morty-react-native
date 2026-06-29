import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Harry Potter" }} />
      <Stack.Screen name="books" options={{ title: "Books" }} />
      <Stack.Screen name="spells" options={{ title: "Spells" }} />
      <Stack.Screen name="houses" options={{ title: "Houses" }} />
      <Stack.Screen name="characters" options={{ title: "Characters" }} />
    </Stack>
  );
}

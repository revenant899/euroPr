import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <Stack.Screen name="components/MainPage" options={{ title: "Головна сторінка" }} />
    <Stack.Screen name="components/CreateProtocol" options={{ title: "Створити протокол" }} />
    <Stack.Screen name="index" options={{ title: "Головна сторінка" }} />
  </Stack>;
}

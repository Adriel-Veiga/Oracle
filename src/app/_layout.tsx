import { Stack } from "expo-router";
import { FavoritesProvider } from "../context/FavoritesContext";
import { colors } from "../theme/colors";

export default function RootLayout() {
  return (
    <FavoritesProvider>
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="detalhes/[id]"
          options={{
            title: "Detalhes da Notícia",
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
          }}
        />
      </Stack>
    </FavoritesProvider>
  );
}

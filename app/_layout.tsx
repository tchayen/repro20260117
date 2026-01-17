import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerLargeTitleEnabled: true,
          headerTransparent: true,
          contentStyle: { backgroundColor: "#fff" },
        }}
      />
      <Stack.Screen
        name="form-sheet-screen"
        options={{
          title: "Form Sheet",
          presentation: "formSheet",
          sheetAllowedDetents: "fitToContents",
          sheetGrabberVisible: true,
          headerTransparent: true,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: "transparent" },
        }}
      />
    </Stack>
  );
}

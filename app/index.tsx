import { Stack, useRouter } from "expo-router";
import { Toolbar } from "expo-router/unstable-toolbar";
import { ScrollView, StyleSheet } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <>
      <Stack.Header>
        <Stack.Header.Title>Home</Stack.Header.Title>
      </Stack.Header>
      <ScrollView
        style={styles.list}
        contentInsetAdjustmentBehavior="automatic"
      />
      <Toolbar>
        <Toolbar.Spacer />
        <Toolbar.Button
          icon="plus"
          onPress={() => router.push("/form-sheet-screen")}
        />
      </Toolbar>
    </>
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
});

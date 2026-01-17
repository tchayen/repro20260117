import { Stack, useRouter } from "expo-router";
import { StyleSheet, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FormSheetScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Stack.Header>
        <Stack.Header.Left>
          <Stack.Header.Button icon="xmark" onPress={() => router.back()} />
        </Stack.Header.Left>
        <Stack.Header.Title>Form Sheet</Stack.Header.Title>
        <Stack.Header.Right>
          <Stack.Header.Button icon="checkmark" onPress={() => router.back()} />
        </Stack.Header.Right>
      </Stack.Header>
      <View style={styles.content}>
        <TextInput
          style={styles.input}
          placeholder="Enter text"
          placeholderTextColor="#999"
          autoFocus
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  input: {
    fontSize: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
  },
});

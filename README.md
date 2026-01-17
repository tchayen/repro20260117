With `<SafeAreaView style={styles.container} edges={["top"]}>`: on first load it doesn't have the top padding, consecutive loads – works.

It works if I use `const { top } = useSafeAreaInsets();`

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function LessonSelectionScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chọn bài học</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/students")}
      >
        <Text style={styles.buttonText}>Danh sách sinh viên</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/countdown")}
      >
        <Text style={styles.buttonText}>Count down</Text>
      </TouchableOpacity>
         <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/todo")}
      >
        <Text style={styles.buttonText}>Todo</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/showimg")}
      >
        <Text style={styles.buttonText}>Show Images</Text>
      </TouchableOpacity>
        <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/weather")}
      >
        <Text style={styles.buttonText}>Weather</Text>
      </TouchableOpacity>
       <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/conversation")}
      >
        <Text style={styles.buttonText}>Conversion</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#f5f6fa" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 30, textAlign: "center" },
  button: { backgroundColor: "#0984e3", padding: 16, borderRadius: 6, marginVertical: 8 },
  buttonText: { color: "#fff", fontSize: 18, textAlign: "center", fontWeight: "600" },
});

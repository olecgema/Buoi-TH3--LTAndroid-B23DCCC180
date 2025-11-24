import React, { useState, useEffect, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Vibration } from "react-native";

export default function CountdownScreen() {
  const [seconds, setSeconds] = useState<string>(""); // input text
  const [count, setCount] = useState<number>(0);      // countdown
  const [running, setRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startCountdown = () => {
    const sec = parseInt(seconds);
    if (isNaN(sec) || sec <= 0) {
      Alert.alert("Lỗi", "Vui lòng nhập số giây hợp lệ");
      return;
    }
    setCount(sec);
    setRunning(true);
  };

  useEffect(() => {
    if (running && count > 0) {
      timerRef.current = setTimeout(() => setCount(count - 1), 1000);
    } else if (running && count === 0) {
      Alert.alert("Time’s up");
      Vibration.vibrate(1000);
      setRunning(false);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [count, running]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đồng hồ đếm ngược</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập số giây"
        keyboardType="numeric"
        value={seconds}
        onChangeText={setSeconds}
        editable={!running}
      />

      <TouchableOpacity style={styles.button} onPress={startCountdown} disabled={running}>
        <Text style={styles.buttonText}>{running ? "Đang chạy..." : "Start"}</Text>
      </TouchableOpacity>

      <Text style={styles.count}>{count}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 24 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 6, marginBottom: 16 },
  button: { backgroundColor: "#27ae60", padding: 14, borderRadius: 6 },
  buttonText: { color: "#fff", fontSize: 18, textAlign: "center", fontWeight: "bold" },
  count: { fontSize: 48, fontWeight: "bold", textAlign: "center", marginTop: 40 },
});

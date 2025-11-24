import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
}

const STORAGE_KEY = "@todos";

export default function TodoScreen() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [input, setInput] = useState<string>("");
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json != null) {
        setTodos(JSON.parse(json));
      }
    } catch (error) {
      console.error("Load error:", error);
    }
  };

  const saveTodos = async (newTodos: TodoItem[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos));
      setTodos(newTodos);
    } catch (error) {
      console.error("Save error:", error);
      Alert.alert("Lỗi", "Không thể lưu dữ liệu");
    }
  };

  const addTodo = () => {
    if (!input.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập tên công việc");
      return;
    }

    if (editingId) {
      const updated = todos.map((t) =>
        t.id === editingId ? { ...t, title: input } : t
      );
      saveTodos(updated);
      setEditingId(null);
    } else {
      const newTodo: TodoItem = {
        id: Date.now().toString(),
        title: input.trim(),
        completed: false,
      };
      saveTodos([...todos, newTodo]);
    }
    setInput("");
  };

  const toggleCompleted = (id: string) => {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTodos(updated);
  };

  const editTodo = (item: TodoItem) => {
    setInput(item.title);
    setEditingId(item.id);
  };

const deleteTodo = (id: string) => {
  const updated = todos.filter((todo) => todo.id !== id);
  saveTodos(updated);
};

  const renderItem = ({ item }: { item: TodoItem }) => (
    <View style={styles.item}>
      <TouchableOpacity
        style={[styles.check, item.completed && styles.checked]}
        onPress={() => toggleCompleted(item.id)}
      />
      <Text style={[styles.title, item.completed && styles.titleCompleted]}>
        {item.title}
      </Text>
      <TouchableOpacity onPress={() => editTodo(item)}>
        <Text style={styles.action}>Sửa</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => deleteTodo(item.id)}>
        <Text style={[styles.action, { color: "red" }]}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>To-Do App</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc..."
          value={input}
          onChangeText={setInput}
          onSubmitEditing={addTodo}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addButtonText}>
            {editingId ? "Cập nhật" : "Thêm"}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 50, color: "#999" }}>
          Chưa có công việc nào
        </Text>}
      />
    </View>
  );
}

// Styles giữ nguyên...
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f6fa" },
  header: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  inputContainer: { flexDirection: "row", marginBottom: 16 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 6, backgroundColor: "#fff" },
  addButton: { backgroundColor: "#0984e3", paddingHorizontal: 20, paddingVertical: 14, borderRadius: 6, marginLeft: 8, justifyContent: "center" },
  addButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  item: { flexDirection: "row", alignItems: "center", padding: 14, backgroundColor: "#fff", marginBottom: 8, borderRadius: 8, elevation: 1 },
  check: { width: 24, height: 24, borderWidth: 2, borderColor: "#ccc", marginRight: 12, borderRadius: 4 },
  checked: { backgroundColor: "#27ae60", borderColor: "#2f31a9ff" },
  title: { flex: 1, fontSize: 16 },
  titleCompleted: { textDecorationLine: "line-through", color: "#888" },
  action: { marginLeft: 12, fontWeight: "bold", color: "#0984e3" },
});
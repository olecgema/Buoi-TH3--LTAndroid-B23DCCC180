import React from "react";
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from "react-native";

interface Student {
  id: number;
  name: string;
  age: number;
  class: string;
}

export default function StudentList() {
  const students: Student[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `Sinh viên ${i + 1}`,
    age: 18 + (i % 5),
    class: `CNTT ${i + 1}`,
  }));

  const renderItem = ({ item }: { item: Student }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => Alert.alert("Sinh viên", item.name)}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text>Tuổi: {item.age}</Text>
      <Text>Lớp: {item.class}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f6fa" },
  item: { backgroundColor: "#fff", padding: 16, marginVertical: 6, borderRadius: 8, elevation: 2 },
  name: { fontSize: 18, fontWeight: "600" },
});

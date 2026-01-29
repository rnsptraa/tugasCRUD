import React, { useState, useEffect } from "react";
import {
  Appbar,
  Button,
  Dialog,
  Portal,
  Surface,
  TextInput,
  List,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Student = {
  id: string;
  name: string;
  age: string; // tetap, tapi dipakai sebagai JURUSAN
  class: string;
};

export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [age, setAge] = useState(""); // jurusan
  const [studentClass, setStudentClass] = useState("");

  const [visible, setVisible] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState(""); // jurusan
  const [editClass, setEditClass] = useState("");

  const loadStudents = async () => {
    const storedStudents = await AsyncStorage.getItem("students");
    if (storedStudents) {
      setStudents(JSON.parse(storedStudents));
    }
    setLoading(false);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const saveStudents = async (updatedStudents: Student[]) => {
    setStudents(updatedStudents);
    await AsyncStorage.setItem("students", JSON.stringify(updatedStudents));
  };

  const addStudent = async () => {
    if (!name || !age || !studentClass) return;

    const newStudent: Student = {
      id: Math.random().toString(),
      name,
      age, // jurusan
      class: studentClass,
    };

    const updatedStudents = [...students, newStudent];
    await saveStudents(updatedStudents);

    setName("");
    setAge("");
    setStudentClass("");
  };

  const deleteStudent = async (id: string) => {
    const updatedStudents = students.filter((s) => s.id !== id);
    await saveStudents(updatedStudents);
  };

  const openEditDialog = (student: Student) => {
    setEditId(student.id);
    setEditName(student.name);
    setEditAge(student.age); // jurusan
    setEditClass(student.class);
    setVisible(true);
  };

  const saveEdit = async () => {
    if (!editId) return;

    const updatedStudents = students.map((s) =>
      s.id === editId
        ? { ...s, name: editName, age: editAge, class: editClass }
        : s,
    );

    await saveStudents(updatedStudents);
    setVisible(false);
    setEditId(null);
    setEditName("");
    setEditAge("");
    setEditClass("");
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f5f5f5",
        }}
      >
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Data Siswa" />
      </Appbar.Header>

      <View style={{ padding: 16, gap: 16, flex: 1 }}>
        <Surface style={{ padding: 16, borderRadius: 12, elevation: 4 }}>
          <TextInput
            label="Nama"
            mode="outlined"
            value={name}
            onChangeText={setName}
            style={{ marginBottom: 8 }}
          />
          <TextInput
            label="Jurusan"
            mode="outlined"
            value={age}
            onChangeText={setAge}
            style={{ marginBottom: 8 }}
          />
          <TextInput
            label="Kelas"
            mode="outlined"
            value={studentClass}
            onChangeText={setStudentClass}
            style={{ marginBottom: 8 }}
          />
          <Button mode="contained" onPress={addStudent}>
            Tambah Siswa
          </Button>
        </Surface>

        <ScrollView style={{ flex: 1, marginTop: 16 }}>
          {students.map((student) => (
            <Surface
              key={student.id}
              style={{
                padding: 12,
                marginBottom: 12,
                borderRadius: 8,
                elevation: 2,
              }}
            >
              <List.Item
                title={student.name}
                description={`Jurusan: ${student.age}\nKelas: ${student.class}`}
                right={() => (
                  <View style={{ flexDirection: "row", gap: 8 }}>
                    <Button compact onPress={() => deleteStudent(student.id)}>
                      Hapus
                    </Button>
                    <Button compact onPress={() => openEditDialog(student)}>
                      Edit
                    </Button>
                  </View>
                )}
              />
            </Surface>
          ))}
        </ScrollView>
      </View>

      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)}>
          <Dialog.Title>Edit Siswa</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Nama"
              value={editName}
              onChangeText={setEditName}
              mode="outlined"
              style={{ marginBottom: 8 }}
            />
            <TextInput
              label="Jurusan"
              value={editAge}
              onChangeText={setEditAge}
              mode="outlined"
              style={{ marginBottom: 8 }}
            />
            <TextInput
              label="Kelas"
              value={editClass}
              onChangeText={setEditClass}
              mode="outlined"
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setVisible(false)}>Batal</Button>
            <Button onPress={saveEdit}>Simpan</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}

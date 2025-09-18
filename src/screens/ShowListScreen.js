// src/screens/StudentListScreen.js
import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

export default function StudentListScreen({ route }) {
  const {
    teacherName,
    selectedClasses,
    selectedSubjects,
    selectedDivisions,
    students,
    subjects,   
    divisions,
    date,
    time,
  } = route.params;


   // Map IDs → Names
  const subjectsNames = selectedSubjects.map((subId) => {
    const sub = subjects.find((s) => s.subId === subId);
    return sub ? sub.subName : subId;
  });

  const divisionsNames = selectedDivisions.map((divId) => {
    const div = divisions.find((d) => d.divId === divId);
    return div ? div.divName : divId;
  });
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Attendance Details</Text>

      <Text style={styles.info}>Teacher: {teacherName}</Text>
      <Text style={styles.info}>
        Classes: {selectedClasses.map((c) => c.className).join(", ")}
      </Text>
      <Text style={styles.info}>
        Subjects: {subjectsNames.join(", ")}
      </Text>
      <Text style={styles.info}>
        Divisions: {divisionsNames.join(", ")}
      </Text>
      <Text style={styles.info}>Total Students: {students.length}</Text>
      <Text style={styles.info}>Date: {date}</Text>
      <Text style={styles.info}>Time: {time}</Text>

      <Text style={styles.subHeader}>Present Students</Text>
      <FlatList
        data={students}
        keyExtractor={(item, idx) =>
          item?.stuId?.toString() || idx.toString()
        }
        renderItem={({ item }) => (
          <View style={styles.studentCard}>
            <Text style={styles.studentText}>
              {item.stuName || item.name} - Present
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No students marked present</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f8f8" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  subHeader: { fontSize: 18, fontWeight: "600", marginTop: 20, marginBottom: 8 },
  info: { fontSize: 16, marginBottom: 4 },
  studentCard: {
    padding: 10,
    marginBottom: 6,
    borderRadius: 6,
    backgroundColor: "#fff",
    elevation: 2,
  },
  studentText: { fontSize: 16 },
  empty: { fontSize: 14, color: "#666", textAlign: "center", marginTop: 20 },
});

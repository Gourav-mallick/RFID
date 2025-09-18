// src/screens/OngoingClassesScreen.js
import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import DumyCardButton from "../components/common/Button/SecondaryButton";

export default function OngoingClassesScreen({ ongoingClasses, onSelectClass, onStartNewClass }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ongoing Classes</Text>

      {ongoingClasses.length === 0 ? (
        <Text style={styles.empty}>No ongoing classes yet</Text>
      ) : (
        <FlatList
          data={ongoingClasses}
          keyExtractor={(item) => item.classId}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => onSelectClass(item)}>
              <Text style={styles.cardText}>{item.className}</Text>
              <Text style={styles.cardText}>Teacher: {item.teacher?.teacherName || "N/A"}</Text>
              <Text style={styles.cardText}>Present Students: {item.students?.length || 0}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      {/* BUTTON to start a completely new class */}
      <View style={styles.newClassBtn}>
        <DumyCardButton title="Start New Class" onPress={onStartNewClass} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 20, textAlign: "center" },
  empty: { textAlign: "center", fontSize: 16, color: "#555" },
  card: {
    backgroundColor: "#d6cfcf",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  cardText: { fontSize: 16 },
  newClassBtn: { marginTop: 20 },
});

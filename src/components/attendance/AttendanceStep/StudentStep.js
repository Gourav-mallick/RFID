// src/components/attendance/AttendanceStep/StudentStep.js
import React, { useState, useEffect } from "react";
import { View, Text, FlatList, StyleSheet, Alert } from "react-native";

// Corrected relative imports
import DateTimeDisplay from "../../common/DateTimeDisplay/DateTimeDisplay";
import DumyCardButton from "../../common/Button/SecondaryButton";
import ForceCloseModal from "../../Modals/ForceCloseModal";

export default function StudentStep({
  students = [],
  scannedStudents = [],
  teacher,
  classRoom,
  classId,
  onCardScan,
  showModal,
  setShowModal,
  onConfirmEnd,
  onStartNewClass,
  handleStudentScan,
}) {
  const [dummyIndex, setDummyIndex] = useState(0);

  useEffect(() => {
    setDummyIndex(0);
  }, [students]);

  // Dummy scan next student
  const handleDummyScanNext = () => {
    if (!students || students.length === 0) {
      Alert.alert("No students loaded for dummy scanning");
      return;
    }
    if (dummyIndex >= students.length) {
      Alert.alert("All students already scanned (dummy)");
      return;
    }
    const nextStudent = students[dummyIndex];
    onCardScan && onCardScan(nextStudent.rfidTag);
    setDummyIndex((d) => d + 1);
  };

  // Dummy end class scan
  const handleDummyEndClass = () => {
    onCardScan && onCardScan(classId);
  };

  return (
    <View style={styles.container}>
      <DateTimeDisplay />
      <Text style={styles.counter}>Present Students: {scannedStudents.length}</Text>

      <FlatList
        data={scannedStudents}
        keyExtractor={(item, index) => (item?.stuId ? item.stuId.toString() : index.toString())}
        renderItem={({ item }) => (
          <View style={styles.cardBox}>
            <Text style={styles.cardText}>
              <Text style={{ fontWeight: "700" }}>{item.stuName || item.name || item.rfidTag}</Text>
              {" - Present"}
            </Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={{ padding: 16 }}>
            <Text>No students scanned yet</Text>
          </View>
        )}
        style={{ width: "100%" }}
      />

      <View style={styles.btnRow}>
        <DumyCardButton onPress={handleDummyScanNext} title="Dummy Scan Next Student" />
        <DumyCardButton onPress={handleDummyEndClass} title="Dummy Class End Scan" />
      </View>

      <View style={styles.newClassBtn}>
        <DumyCardButton onPress={onStartNewClass} title="Start Another New Class" />
      </View>

      <ForceCloseModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={() => {
          setShowModal(false);
          onConfirmEnd();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: "center" },
  counter: { fontSize: 16, fontWeight: "700", marginBottom: 10 },
  cardBox: {
    backgroundColor: "#d6cfcf",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    width: "100%",
  },
  cardText: { fontSize: 16 },
  btnRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 20,
  },
  newClassBtn: { marginTop: 20, width: "100%" },
});

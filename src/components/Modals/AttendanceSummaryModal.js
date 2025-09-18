// src/components/Modals/AttendanceSummaryModal.js
import React from "react";
import { View, Text, Modal, StyleSheet, TouchableOpacity } from "react-native";

export default function AttendanceSummaryModal({
  visible,
  presentCount,
  unEnrolledCount,
  unScheduledCount,
  onClose,      // Cancel → back to Overview
  onShowList,   // Show full student/class details
  onSubmit,     // Save attendance into SQLite
}) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Attendance Summary</Text>

          <Text style={styles.item}>Present Students: {presentCount}</Text>
          <Text style={styles.item}>Unenrolled Students: {unEnrolledCount}</Text>
          <Text style={styles.item}>Unscheduled Students: {unScheduledCount}</Text>

          <View style={styles.buttonRow}>
            {/* Cancel */}
            <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={onClose}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>

            {/* Show List */}
            <TouchableOpacity style={[styles.btn, styles.listBtn]} onPress={onShowList}>
              <Text style={styles.btnText}>Show List</Text>
            </TouchableOpacity>

            {/* Submit */}
            <TouchableOpacity style={[styles.btn, styles.submitBtn]} onPress={onSubmit}>
              <Text style={styles.btnText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modal: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 10,
    padding: 20,
    elevation: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
    textAlign: "center",
  },
  item: {
    fontSize: 16,
    marginBottom: 8,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  btn: {
    flex: 1,
    marginHorizontal: 5,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelBtn: {
    backgroundColor: "#bbb",
  },
  listBtn: {
    backgroundColor: "#007bff",
  },
  submitBtn: {
    backgroundColor: "green",
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
});

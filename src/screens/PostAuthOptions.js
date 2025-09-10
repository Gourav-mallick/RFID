// 👉 After authentication, show two buttons
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  } from "react-native";

export default function PostAuthOptions({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose an Option</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace("StartAttendanceCycle")}
      >
        <Text style={styles.buttonText}>Start Attendance </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace("WriteCardScreen")}
      >
        <Text style={styles.buttonText}>Go to Write Card</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 6,
    padding: 10,
    marginVertical: 10,
    width: "80%",
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    width: "80%",
    marginVertical: 10,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  checkbox: { marginVertical: 5, padding: 10, borderRadius: 6, backgroundColor: "#eee" },
  selectedBox: { backgroundColor: "#cce5ff" },
  checkboxText: { fontSize: 16 },
});

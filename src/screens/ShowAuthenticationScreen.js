// src/screens/ShowAuthenticationScreen.js
import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { fetchAllData, saveData } from "../services/DataService";
import { DataContext } from "../context/DataContext";

export default function ShowAuthenticationScreen({ navigation }) {
  const { setAppData } = useContext(DataContext);
  const [loading, setLoading] = useState(false);

  const handleFetchData = async () => {
    setLoading(true);
    try {
      const data = await fetchAllData(); // fetch from API
      if (!data) throw new Error("No data fetched");

      await saveData(data); // save locally
      setAppData(data); // update DataContext

      Alert.alert("Success", "Data saved locally");
      navigation.replace("StartAttendanceCycle"); // go to next screen
    } catch (error) {
      console.error("Fetch/Save error:", error);
      Alert.alert("Error", "Failed to fetch data. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>No local data found</Text>
      <Text style={styles.subtitle}>
        Please fetch data to start attendance cycle
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleFetchData}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Fetch Data & Continue</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 20, textAlign: "center" },
  button: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    width: "80%",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});

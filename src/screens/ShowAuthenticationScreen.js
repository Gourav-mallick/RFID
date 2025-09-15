// src/screens/ShowAuthenticationScreen.js

import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert ,
} from "react-native";
const { width, height } = Dimensions.get("window");
import { fetchAllData, saveData } from "../services/DataService";
import CheckBox from '@react-native-community/checkbox';
//import { DataContext } from "../context/DataContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
// 👉 API base
const API_BASE = "http://192.168.1.57:3000";

// 👉 Fetch functions
const fetchInstitutes = async () => {
  try {
    const response = await fetch(`${API_BASE}/institutionData`);
    return await response.json();
  } catch (error) {
    console.error("❌ Error fetching institutes:", error);
    return [];
  }
};

// ✅ Always return clean login array
const fetchLoginData = async () => {
  try {
    const response = await fetch("http://192.168.1.57:3000/login");
    const data = await response.json();

    return Array.isArray(data) ? data : data.login || [];
  } catch (error) {
    console.error("❌ Error fetching login data:", error);
    return [];
  }
};


export default function ShowAuthenticationScreen({ navigation }) {
//  const { setAppData } = useContext(DataContext);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedInstitute, setSelectedInstitute] = useState([]);
  const [institutes, setInstitutes] = useState([]);


   const toggleSelection = (id) => {
    if (selectedInstitute.includes(id)) {
      // remove if already selected
      setSelectedInstitute(selectedInstitute.filter((item) => item !== id));
    } else {
      // add new selection
      setSelectedInstitute([...selectedInstitute, id]);
    }
  };
  // 👉 Load institutes once
  useEffect(() => {
    const loadInstitutes = async () => {
      const data = await fetchInstitutes();
      setInstitutes(data || []);
    };
    loadInstitutes();
  }, []);

  const handleLogin = async () => {
    if (!selectedInstitute || !username || !password) {
      Alert.alert("Missing Fields", "Please select institute & enter credentials");
      return;
    }

    setLoading(true);
    try {
      const loginData = await fetchLoginData();

      // 1️⃣ Fetch login data only
      const user = loginData.find(
        (u) =>
          u.username === username &&
          u.password === password &&
          u.instId === selectedInstitute
      );

      if (!user) {
        Alert.alert("Invalid", "Username, password, or institute is incorrect");
        setLoading(false);
        return;
      }

      // Save user locally
      await AsyncStorage.setItem("userData", JSON.stringify(user));
      console.log("📥 User saved locally:", user);

      Alert.alert("✅ Success", "Login successful!");
      navigation.replace("PostAuth");

      // 3️⃣ Background fetch full data & save
      setTimeout(async () => {
        const fullData = await fetchAllData();
       
        await saveData(fullData);
        setAppData(fullData);
        console.log("📥 Background sync completed");
      }, 100);

    } catch (error) {
      console.error("Login error:", error);
      Alert.alert("Error", "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>
        {/* Fixed UI */}
        <Text style={styles.title}>Authentication Required</Text>
        <Text style={styles.subtitle}>Select Institute & Login</Text>

        {/* Scrollable Institute List */}
        <View style={styles.listContainer}>
          <FlatList
      data={institutes}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 5 }}>
          <CheckBox
            value={selectedInstitute.includes(item.id)}
            onValueChange={() => toggleSelection(item.id)}
          />
          <Text style={{ marginLeft: 8 }}>{item.idWithName}</Text>
        </View>
      )}
    />
        </View>

        {/* Fixed Login Form */}
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Login</Text>}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: width * 0.05,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    fontSize: width * 0.06,
    fontWeight: "700",
    marginBottom: height * 0.01,
    textAlign: "center",
  },
  subtitle: {
    fontSize: width * 0.045,
    color: "#555",
    marginBottom: height * 0.02,
    textAlign: "center",
  },
  listContainer: {
    width: "100%",
    maxHeight: height * 0.3, // ✅ scrollable area for the institute list
    marginBottom: height * 0.02,
  },
  checkbox: {
    marginVertical: height * 0.005,
    padding: height * 0.015,
    borderRadius: 6,
    backgroundColor: "#eee",
  },
  selectedBox: {
    backgroundColor: "#cce5ff",
  },
  checkboxText: {
    fontSize: width * 0.04,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 6,
    padding: height * 0.015,
    marginVertical: height * 0.01,
    width: "90%",
    fontSize: width * 0.04,
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: height * 0.018,
    borderRadius: 6,
    alignItems: "center",
    width: "90%",
    marginVertical: height * 0.02,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: width * 0.045,
  },
});
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import CheckBox from "@react-native-community/checkbox";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createTables } from "../storage/schema";
import {
  fetchInstitutes,
  fetchLogins,
  fetchAllData,
  saveDataToSQLite,
} from "../services/DataServiceLocal";

const { width } = Dimensions.get("window");

export default function ShowAuthentication({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [institutes, setInstitutes] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // ✅ Step 1: On mount → check session + fetch institutes
  useEffect(() => {
    const initialize = async () => {
      

      try {
        const insts = await fetchInstitutes();
        setInstitutes(Array.isArray(insts) ? insts : []);
      } catch (err) {
        Alert.alert("Error", "Failed to fetch institutes.");
      } finally {
        setInitialLoading(false);
      }
    };

    initialize();
  }, [navigation]);

  // ✅ Step 2: Handle login
  const handleLogin = async () => {
    if (selectedIds.length === 0 || !username || !password) {
      Alert.alert("Missing Fields", "Please select institute(s) and enter credentials");
      return;
    }

    setLoading(true);
    try {
      // 1. Check credentials
      const logins = await fetchLogins();
      const user = logins.find(
        (u) =>
          u.username === username &&
          u.password === password &&
          selectedIds.includes(u.instId)
      );

      if (!user) {
        Alert.alert("Invalid", "Wrong username, password, or institute");
        return;
      }

      // 2. Save session
      await AsyncStorage.setItem("userData", JSON.stringify(user));

      // 3. Create tables
      await createTables();

      // 4. Fetch & save data for selected institutes
      const fullData = await fetchAllData();
      await saveDataToSQLite(fullData, selectedIds);

      Alert.alert("✅ Success", "Login successful, data saved locally.");
      navigation.replace("PostAuth");
    } catch (err) {
      console.error("Login error:", err);
      Alert.alert("Error", "Login or data sync failed.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Step 3: UI render
  if (initialLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text>Loading institutes...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Authentication Required</Text>
        <Text style={styles.subtitle}>Select Institute & Login</Text>

        {/* Institute list */}
        <FlatList
          data={institutes}
          keyExtractor={(item) => item.instId.toString()}
          renderItem={({ item }) => (
            <View style={styles.checkboxRow}>
              <CheckBox
                value={selectedIds.includes(item.instId)}
                onValueChange={() =>
                  setSelectedIds((prev) =>
                    prev.includes(item.instId)
                      ? prev.filter((id) => id !== item.instId)
                      : [...prev, item.instId]
                  )
                }
              />
              <Text style={styles.checkboxLabel}>{item.instName}-{item.instId}</Text>
            </View>
          )}
          ListEmptyComponent={<Text>No institutes available</Text>}
        />

        {/* Username + Password */}
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Login button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 15,
    textAlign: "center",
  },
  checkboxRow: { flexDirection: "row", alignItems: "center", marginVertical: 5 },
  checkboxLabel: { marginLeft: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 6,
    padding: 12,
    marginVertical: 8,
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 15,
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});

// src/screens/LoginScreen.js
import React, {useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { DataContext } from "../context/DataContext";


export default function LoginScreen({ navigation }) {
  
  const [instituteUrl, setInstituteUrl] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const { appData } = useContext(DataContext);

  useEffect(() => {
    if (appData) {
      console.log("Fetched Data:", appData);   // ✅ Print full JSON
      console.log("Students:", appData.students);  // ✅ Print only students
      console.log("Teachers:", appData.teachers);  // ✅ Print only teachers
    }
  }, [appData]);

  if (!appData) return <Text>Loading...</Text>;

  // Check if already logged in
 

  const handleLogin = async () => {
    // Validate fields
    if (!instituteUrl || !username || !password) {
      Alert.alert('Missing Info', 'Please fill all fields');
      return;
    }

    // Check credentials
    if (username === 'admin' && password === '123456') {
      // Save institute for future auto-login
      navigation.navigate("SaveDataLocal");
     // Alert.alert("logedIn")
    } else {
      Alert.alert('Invalid Credentials', 'Username or password is incorrect');
    }
  };

  return (
    <View style={styles.container}>
   {/*
      <Text style={styles.label}>Select Institute</Text>
      <View style={styles.dropdown}>
        <Picker

        >
          <Picker.Item label="Select Institute" value="" />
          <Picker.Item label="College A" value="collegeA" />
          <Picker.Item label="College B" value="collegeB" />
        </Picker>
      </View>

      <Text style={styles.label}>Select Option</Text>
      <View style={styles.dropdown}>
        <Picker selectedValue={option} onValueChange={val => setOption(val)}>
          <Picker.Item label="Choose Option" value="" />
          <Picker.Item label="Teacher" value="teacher" />
          <Picker.Item label="Student" value="student" />
        </Picker>
      </View>
*/ }
 
   
    
      <Text style={styles.loginTitle}>Configuration setup</Text>
      <TextInput
        style={styles.input}
        placeholder="InstituteUrl"
        value={instituteUrl}
        onChangeText={setInstituteUrl}
      />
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

      <TouchableOpacity
        style={[styles.button, styles.saveBtn]}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => alert('Register Screen Coming Soon!')}>
        <Text style={styles.registerText}>If institute not Create LoginId and Password</Text>
        <Text style={styles.registerLink}>Create Username & Password here</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#eee',
  },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 5 },
  dropdown: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  loginTitle: { fontSize: 18, fontWeight: '700', marginVertical: 15 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingVertical: 8,
    marginBottom: 20,
  },
  button: {
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },
  saveBtn: { backgroundColor: '#ff8080' },
  buttonText: { color: '#000', fontWeight: '600' },
  registerText: { textAlign: 'center', fontSize: 14, color: '#333' },
  registerLink: {
    textAlign: 'center',
    color: 'red',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  Alert,Dimensions 
} from "react-native";
import { fetchAllData, saveData, loadData } from "../services/DataService"; // ⬅️ Named imports
const { width, height } = Dimensions.get("window");


// base sizes (design reference, e.g., 360x800 device)
const guidelineBaseWidth = 360;
const guidelineBaseHeight = 800;

const scale = size => (width / guidelineBaseWidth) * size;
const verticalScale = size => (height / guidelineBaseHeight) * size;
const moderateScale = (size, factor = 0.5) =>
  size + (scale(size) - size) * factor;


// 🔹 Helpers
const getUserName = (u) =>
  u.studentName || u.teacherName || u.className || u.name || "";

const getUserId = (u) =>
  u.stuId || u.teacherId || u.classId || u.id || "";




export default function RegisterCardScreen({navigation}) {
  const [writeOption, setWriteOption] = useState("new");
  const [userType, setUserType] = useState("student");
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);

  // Fetch users depending on type
  useEffect(() => {
    loadData().then((allData) => {
      if (!allData) return;

      if (userType === "student") {
        setUsers(allData.students || []);
      } else if (userType === "staff") {
        setUsers(allData.teachers || []);
      } else if (userType === "class") {
        setUsers(allData.classes || []);
      }
    });

    setSelectedUser(null);
  }, [userType]);

  // Filter users
  const filteredUsers = users.filter((u) => {
    const name = getUserName(u);
    const id = getUserId(u);
    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      id.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleScan = async () => {
    if (!selectedUser) return;

    try {
      const allData = await loadData();

      if (!allData) {
        Alert.alert("Error", "No local data found, please sync first");
        return;
      }

      const student = allData.students.find(
        (s) => s.stuId === selectedUser.stuId
      );

      const classInfo = allData.classes.find(
        (c) => c.classId === student?.classId
      );

      const registrations = allData.studentRegistrations.filter(
        (r) => r.stuId === student?.stuId
      );

      const rollNo = allData.rollNumbers.find(
        (r) => r.stuId === student?.stuId
      );

      const subjects = registrations.map((reg) =>
        allData.subjects.find((sub) => sub.subId === reg.subjectId)
      );

      const attendance = allData.attendance.filter(
        (att) => att.stuId === student?.stuId
      );

      const fullStudentData = {
        ...student,
        class: classInfo,
        rollNo: rollNo?.rollNo,
        subjects,
        attendance,
      };

      Alert.alert("Card Written", JSON.stringify(fullStudentData, null, 2));
    } catch (error) {
      console.error("❌ Error reading student data:", error);
      Alert.alert("Error", "Could not fetch student details");
    }
  };

const handleBackAttandance=()=>{
 navigation.replace("StartAttendanceCycle");
}
  return (
    <View style={styles.container}>
      {/* Write Card Options */}
      <Text style={styles.subtitle}>Write Card</Text>
      <View style={styles.row}>
        {["new", "rewrite", "blank", "add", "del"].map((opt) => (
          <TouchableOpacity
            key={opt}
            style={styles.radioContainer}
            onPress={() => setWriteOption(opt)}
          >
            <View
              style={[
                styles.radioCircle,
                writeOption === opt && styles.radioSelected,
              ]}
            />
            <Text style={styles.radioLabel}>
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* User Type */}
      <Text style={styles.subtitle}>User Type</Text>
      <View style={styles.row}>
        {["staff", "student", "class"].map((type) => (
          <TouchableOpacity
            key={type}
            style={styles.radioContainer}
            onPress={() => setUserType(type)}
          >
            <View
              style={[
                styles.radioCircle,
                userType === type && styles.radioSelected,
              ]}
            />
            <Text style={styles.radioLabel}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search */}
      <Text style={styles.subtitle}>Select User Details</Text>
      <TextInput
        style={styles.input}
        placeholder="Search by name or ID"
        value={search}
        onChangeText={setSearch}
      />

      {/* Scrollable List */}
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => String(getUserId(item))}
        style={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No users found</Text>
        }
        renderItem={({ item }) => {
          const isSelected =
            selectedUser && getUserId(selectedUser) === getUserId(item);

          return (
            <TouchableOpacity
              style={[styles.listItem, isSelected && styles.selectedItem]}
              onPress={() => setSelectedUser(item)}
            >
              <Text style={styles.listItemText}>
                {getUserName(item)} ({getUserId(item)})
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* Scan Card Button */}
      {selectedUser && (
        <TouchableOpacity style={styles.scanBtn} onPress={handleScan}>
          <Text style={styles.scanBtnText}>Scan Card</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity style={styles.backBtn} onPress={handleBackAttandance}>
          <Text style={styles.backBtnText}>Start Attendance</Text>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#eee", 
    padding: scale(16),
    justifyContent: "center", // ⬅️ vertical center
  
  },
  subtitle: { 
    fontSize: moderateScale(16), 
    fontWeight: "600", 
    marginTop: verticalScale(12), 
    marginBottom: verticalScale(6) 
  },
  row: { 
    flexDirection: "row", 
    flexWrap: "wrap", 
    marginBottom: verticalScale(8) 
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: scale(12),
    marginBottom: verticalScale(6),
  },
  radioCircle: {
    height: scale(18),
    width: scale(18),
    borderRadius: scale(9),
    borderWidth: 2,
    borderColor: "#444",
    marginRight: scale(6),
  },
  radioSelected: { backgroundColor: "#5e554eff" },
  radioLabel: { fontSize: moderateScale(14), color: "#222" },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: scale(6),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(8),
    backgroundColor: "#fff",
    marginBottom: verticalScale(10),
  },
  list: {
    maxHeight: verticalScale(200),
    marginBottom: verticalScale(12),
    backgroundColor: "#fff",
    borderRadius: scale(6),
    borderWidth: 1,
    borderColor: "#ddd",
  },
  listItem: {
    padding: scale(12),
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  selectedItem: { backgroundColor: "#c8f7c5" },
  listItemText: { fontSize: moderateScale(14), color: "#333" },
  emptyText: { 
    padding: scale(12), 
    textAlign: "center", 
    color: "#666",
    fontSize: moderateScale(13),
  },
  scanBtn: {
    backgroundColor: "#4caf50",
    padding: verticalScale(14),
    borderRadius: scale(8),
    marginTop: verticalScale(10),
    alignItems: "center",
  },
  scanBtnText: { 
    color: "#fff", 
    fontSize: moderateScale(16), 
    fontWeight: "600" 
  },
  backBtn:{
    backgroundColor: "#4caf50",
  paddingVertical: verticalScale(10),  
  paddingHorizontal: scale(12),       
  borderRadius: scale(8),
  marginTop: verticalScale(12),
  alignSelf: "center",                 
  marginHorizontal: scale(16),         
  minWidth: scale(120), 
  },
  backBtnText: { 
  color: "#fff", 
  fontSize: moderateScale(12), 
  fontWeight: "400", 
  textAlign: "center",
}
});

// src/screens/AttendanceCycleScreen.js
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import ReadyStep from "../components/attendance/AttendanceStep/ReadyStep";
import StaffStep from "../components/attendance/AttendanceStep/StaffStep";
import StudentStep from "../components/attendance/AttendanceStep/StudentStep";
import PrimaryButton from "../components/common/Button/PrimaryButton";
import { getTableData, clearLocalData } from "../services/DataServiceLocal";

export default function AttendanceCycleScreen({ navigation }) {
  const [step, setStep] = useState("ready"); // ready → staff → student → end
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [currentClass, setCurrentClass] = useState(null);
  const [currentTeacher, setCurrentTeacher] = useState(null);
  const [scannedStudents, setScannedStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
const [scanIndex, setScanIndex] = useState(0);

  // ✅ Load all classes + teachers from DB at start
  useEffect(() => {
    async function loadData() {
      const classData = await getTableData("classes");
      const teacherData = await getTableData("teachers");

      setClasses(classData);
      setTeachers(teacherData);
    }
    loadData();
  }, []);


const handleStudentScan = () => {
  if (!currentClass || students.length === 0) return;

  if (scanIndex >= students.length) return; // all students scanned

  const nextStudent = students[scanIndex];

  // Mark student present in current class
  const updatedClasses = classes.map(cls =>
    cls.id === currentClass.id
      ? { ...cls, students: [...cls.students, nextStudent] }
      : cls
  );
  setClasses(updatedClasses);

  // Move to next student
  setScanIndex(scanIndex + 1);
};

const handleStartNewClass = () => {
  setCurrentClass(null);
  setCurrentTeacher(null);
  setStudents([]);
  setScannedStudents([]);
  setScanIndex(0);
  setStep("ready");
};

  // ✅ Central scan handler
  const handleCardScan = async (cardId) => {
    console.log("[SCAN]", step, cardId);
  if (!cardId) {
    console.warn("[handleCardScan] cardId is undefined!");
    return;
  }
    // Step 1: READY → Expect classId
    if (step === "ready") {
      const matchedClass = classes.find((c) => c.classId === cardId);
      if (!matchedClass) {
        Alert.alert("Invalid Class Card");
        return;
      }
      setCurrentClass(matchedClass);
      setStep("staff");
      return;
    }

    // Step 2: STAFF → Expect teacherId
    if (step === "staff") {
      const matchedTeacher = teachers.find((t) => t.teacherId === cardId);
      if (!matchedTeacher) {
        Alert.alert("Invalid Teacher Card");
        return;
      }
      setCurrentTeacher(matchedTeacher);

      // Load students for this class
      const stuData = await getTableData("students");
     // const filtered = stuData.filter((s) => s.classId === currentClass.classId);
      setStudents(stuData);
      setStep("student");
      return;
    }

    // Step 3: STUDENT → Expect student.rfidTag
   if (step === "student") {
    // If teacher scanned class card to end class
    if (currentClass && (cardId === currentClass.classId || cardId === currentClass.id)) {
      setShowModal(true);
      return;
    }

    // Ensure we have a students list in parent to match against
    let lookupStudents = students;
    if (!lookupStudents || lookupStudents.length === 0) {
      // load full students DB as fallback (safe)
      lookupStudents = await getTableData("students");
      setStudents(lookupStudents); // optional: keep parent in sync
    }

    // Find student object (object, not just id)
    const matchedStudent = lookupStudents.find((s) => s.rfidTag === cardId);

    if (!matchedStudent) {
      Alert.alert("Invalid Student Card");
      return;
    }

    // Add to scannedStudents using functional update to avoid stale closures
    setScannedStudents((prev) => {
      if (prev.some((p) => p.stuId === matchedStudent.stuId)) {
        // already scanned — notify and don't mutate
        Alert.alert("Already Marked", matchedStudent.stuName);
        return prev;
      }
      const next = [...prev, matchedStudent];
      console.log("Added scanned student:", matchedStudent.stuName, "-> total:", next.length);
      return next;
    });

    return;
  }

  Alert.alert("Invalid Card");
};


  const onConfirmEnd = () => {
    setShowModal(false);
    navigation.navigate("ClassDetails");
  };

  return (
    <View style={styles.container}>

      {/* READY STEP */}
      {step === "ready" && (
        <>
      <PrimaryButton title={"Clear local data"} onPress={clearLocalData} />
        <ReadyStep
          openClasses={[]} // for now no persistence of "active"
          onCardScan={handleCardScan}
        />
        </>
      )}

      {/* STAFF STEP */}
      {step === "staff" && (
        <StaffStep
          classRoom={currentClass?.className}
          onCardScan={handleCardScan}
        />
      )}

      {/* STUDENT STEP */}
      {step === "student" && (
        <StudentStep
          students={students}
          scannedStudents={scannedStudents}
          teacher={currentTeacher?.teacherName}
          classRoom={currentClass?.className}
          onCardScan={handleCardScan}
          handleEndClass={() => setStep("end")}
          showModal={showModal}
          setShowModal={setShowModal}
          onConfirmEnd={onConfirmEnd}
          onStartNewClass={handleStartNewClass}
          handleStudentScan={handleStudentScan}
          classId={currentClass?.classId || currentClass?.id}
        />
      )}

      {/* END STEP */}
      {step === "end" && (
        <Text style={styles.completed}>✅ Scan Class Card Again to End</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  completed: { fontSize: 18, fontWeight: "700", color: "green", marginTop: 20 },
});

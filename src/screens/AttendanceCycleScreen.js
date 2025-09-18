// src/screens/AttendanceCycleScreen.js
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import ReadyStep from "../components/attendance/AttendanceStep/ReadyStep";
import StaffStep from "../components/attendance/AttendanceStep/StaffStep";
import StudentStep from "../components/attendance/AttendanceStep/StudentStep";
import PrimaryButton from "../components/common/Button/PrimaryButton";
import { getTableData, clearLocalData } from "../services/DataServiceLocal";
import OngoingClassesScreen from "./OngoingClassesScreen";

export default function AttendanceCycleScreen({ navigation }) {
  const [step, setStep] = useState("ready"); // ready → staff → student → end → ongoingClasses
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [currentClass, setCurrentClass] = useState(null);
  const [currentTeacher, setCurrentTeacher] = useState(null);
  const [scannedStudents, setScannedStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [scanIndex, setScanIndex] = useState(0);
const [submittedClasses, setSubmittedClasses] = useState([]);

  // **Hold all ongoing sessions**
  const [ongoingClasses, setOngoingClasses] = useState([]);

  // Load all classes and teachers
  useEffect(() => {
    async function loadData() {
      const classData = await getTableData("classes");
      const teacherData = await getTableData("teachers");
      setClasses(classData || []);
      setTeachers(teacherData || []);
    }
    loadData();
  }, []);

  // Scan next student
const handleStudentScan = () => {
  if (!currentClass || students.length === 0) return;
  if (scanIndex >= students.length) return;

  const nextStudent = students[scanIndex];

  // Update current scannedStudents
  setScannedStudents(prev => {
    if (prev.some(p => p.stuId === nextStudent.stuId)) return prev;
    const updated = [...prev, nextStudent];

    // Also update ongoingClasses
    setOngoingClasses(prevClasses => {
      return prevClasses.map(c =>
        c.classId === currentClass.classId
          ? { ...c, students: updated, teacher: currentTeacher }
          : c
      );
    });

    return updated;
  });

  setScanIndex(scanIndex + 1);
};


  // Start another new class
  const handleStartNewClass = () => {
    if (currentClass) {
      // Save current session in ongoing classes array
      const sessionExists = ongoingClasses.find((c) => c.classId === currentClass.classId);
      if (!sessionExists) {
        setOngoingClasses((prev) => [
          ...prev,
          {
            classId: currentClass.classId,
            className: currentClass.className,
            teacher: currentTeacher,
            students: scannedStudents,
          },
        ]);
      }
    }
    // Navigate to ongoing classes screen
    setStep("ongoingClasses");
  };

  // Select a session from ongoing classes
  const handleSelectOngoingClass = (session) => {
    setCurrentClass({ classId: session.classId, className: session.className });
    setCurrentTeacher(session.teacher);
    setScannedStudents(session.students);
    setScanIndex(session.students.length);
    // Load students for this class
    getTableData("students").then((stuData) => {
      const filtered = stuData.filter((s) => s.classId === session.classId);
      setStudents(filtered);
      setStep("student");
    });
  };

  // Central card scan handler
  const handleCardScan = async (cardId) => {
    if (!cardId) return;

    // READY step → expect class card
   if (step === "ready") {
  const ongoing = ongoingClasses.find(c => c.classId === cardId);
  if (ongoing) {
    Alert.alert(
      "Class Already Ongoing",
      `Class ${ongoing.className} is already in progress. End it before starting a new session.`
    );
    return;
  }

  const matchedClass = classes.find(c => c.classId === cardId);
  if (!matchedClass) {
    Alert.alert("Invalid Class Card");
    return;
  }

  setCurrentClass(matchedClass);
  setCurrentTeacher(null);
  setStudents([]);
  setScannedStudents([]);
  setScanIndex(0);
  setStep("staff");
  return;
}


    // STAFF step → expect teacher card
    if (step === "staff") {
      const matchedTeacher = teachers.find((t) => t.teacherId === cardId);
      if (!matchedTeacher) {
        Alert.alert("Invalid Teacher Card");
        return;
      }
      setCurrentTeacher(matchedTeacher);
      const stuData = await getTableData("students");
      const filtered = stuData.filter((s) => s.classId === currentClass.classId);
      setStudents(filtered);
      setStep("student");
      return;
    }

    // STUDENT step → student card or class card
   if (step === "student") {
  // Teacher scans same class card → show end modal
  if (cardId === currentClass.classId) {
    setShowModal(true);
    return;
  }

  // Otherwise, treat as student card
  const matchedStudent = students.find((s) => s.rfidTag === cardId);
  if (!matchedStudent) {
    Alert.alert("Invalid Student Card");
    return;
  }

  setScannedStudents((prev) => {
    if (prev.some((p) => p.stuId === matchedStudent.stuId)) {
      Alert.alert("Already Marked", matchedStudent.stuName);
      return prev;
    }

    const updated = [...prev, matchedStudent];

    // ✅ Update the corresponding session in ongoingClasses
    setOngoingClasses((prevClasses) =>
      prevClasses.map((c) =>
        c.classId === currentClass.classId
          ? { ...c, students: updated, teacher: currentTeacher }
          : c
      )
    );

    return updated;
  });
  return;
}


    Alert.alert("Invalid Card");
  };

  const onConfirmEnd = () => {
    setShowModal(false);
    navigation.navigate("ClassDetails", {
      classInfo: {
        classId: currentClass.classId,
        className: currentClass.className,
        teacher: currentTeacher,
        students: scannedStudents,
         endTime: new Date().toISOString(),
      },
      ongoingClasses,
      submittedClasses,
    });
  };

  return (
    <View style={styles.container}>
      {step === "ready" && (
        <>
          <PrimaryButton title={"Clear local data"} onPress={clearLocalData} />
          <ReadyStep openClasses={[]} onCardScan={handleCardScan} />
        </>
      )}

      {step === "staff" && (
        <StaffStep classRoom={currentClass?.className} onCardScan={handleCardScan} />
      )}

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
          classId={currentClass?.classId}
        />
      )}

      {step === "ongoingClasses" && (
  <OngoingClassesScreen
  ongoingClasses={ongoingClasses}
  onSelectClass={handleSelectOngoingClass}
  onStartNewClass={() => {
    // Save current session if any
    if (currentClass) {
      const exists = ongoingClasses.find(c => c.classId === currentClass.classId);
      if (!exists) {
        setOngoingClasses(prev => [
          ...prev,
          {
            classId: currentClass.classId,
            className: currentClass.className,
            teacher: currentTeacher,
            students: scannedStudents,
          },
        ]);
      }
    }

    // Reset current session for new class
    setCurrentClass(null);
    setCurrentTeacher(null);
    setStudents([]);
    setScannedStudents([]);
    setScanIndex(0);
    setStep("ready"); // go to ReadyStep to scan new class
  }}
/>

)}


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

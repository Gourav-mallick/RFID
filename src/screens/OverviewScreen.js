// src/screens/OverviewScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import AttendanceSummaryModal from '../components/Modals/AttendanceSummaryModal';
import PrimaryButton from '../components/common/Button/PrimaryButton';
import DateTimeDisplay from '../components/common/DateTimeDisplay/DateTimeDisplay';
import { getTableData } from '../services/DataServiceLocal';

export default function OverviewScreen({ navigation, route }) {
  const { selectedClasses = [] } = route.params || {};

  // ✅ teacher name comes from ongoing class
  const teacherName = selectedClasses[0]?.teacher?.teacherName || 'Unknown';

  const [subjects, setSubjects] = useState([]);
  const [divisions, setDivisions] = useState([]);

  const [selectedDivisions, setSelectedDivisions] = useState([]);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  const [subjectHeads, setSubjectHeads] = useState([]);
  const [selectedSubjectHead, setSelectedSubjectHead] = useState(null);

  const presentCount = selectedClasses.reduce(
    (sum, cls) => sum + (cls.students?.length || 0),
    0,
  );

  const unEnrolledCount = 0;
  const unScheduledCount = 0;

  // 🔄 Load subjects and division dynamically for selected classes
  useEffect(() => {
    async function loadData() {
      if (!selectedClasses.length) return;

      // 1. Collect selected class IDs
      const classIds = selectedClasses.map(c => c.classId);

      // 2. Fetch divisions for these classes
      const divisions = await getTableData('division');
      const filteredDivisions = divisions.filter(d =>
        classIds.includes(d.classId),
      );
      setDivisions(filteredDivisions);

      // 3. Fetch ALL subjects (no filtering for now)
      const allSubjects = await getTableData('subjects');
      setSubjects(allSubjects);
    }

    loadData();
  }, [selectedClasses]);

 useEffect(() => {
  async function loadHeads() {
    try {
      const heads = await getTableData("subjectHeads");
     // console.log('Loaded Subject Heads:', heads); // check if data exists
      const formatted = heads.map(h => ({ label: h.type, value: h.headId }));
      setSubjectHeads(formatted);
    } catch (error) {
      console.log('Error fetching subject heads:', error);
    }
  }

  loadHeads();
}, []);


  const handleSubmit = () => {
    if (!selectedSubjectHead || !selectedDivisions.length === 0 || selectedSubjects.length === 0) {
      Alert.alert(
        'Missing Info',
        'Please select a Division and at least one Subject or subject head',
      );
      return;
    }

    // TODO: Save to SQLite (stub for now)
    console.log('Saving attendance:', {
      selectedClasses,
      divisions: selectedDivisions,
      subjects: selectedSubjects,
    });

    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <DateTimeDisplay />

      <Text style={styles.teacherText}>Teacher : {teacherName}</Text>
      <Text style={styles.teacherText}>Total Students: {presentCount}</Text>

      <PrimaryButton title={'Click to submit Class'} onPress={handleSubmit} />

      <Text style={styles.label}>Select Divisions (multiple)</Text>
      {divisions.map(d => (
        <TouchableOpacity
          key={d.divId}
          style={[
            styles.multiItem,
            selectedDivisions.includes(d.divId) && styles.multiItemSelected,
          ]}
          onPress={() =>
            setSelectedDivisions(
              prev =>
                prev.includes(d.divId)
                  ? prev.filter(id => id !== d.divId) // deselect
                  : [...prev, d.divId], // select
            )
          }
        >
          <Text>{d.divName}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Select Subjects (multiple)</Text>
      {subjects.map(s => (
        <TouchableOpacity
          key={s.subId}
          style={[
            styles.multiItem,
            selectedSubjects.includes(s.subId) && styles.multiItemSelected,
          ]}
          onPress={() =>
            setSelectedSubjects(prev =>
              prev.includes(s.subId)
                ? prev.filter(id => id !== s.subId)
                : [...prev, s.subId],
            )
          }
        >
          <Text>{s.subName}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Select Subject Head</Text>
      <RNPickerSelect
        onValueChange={value => setSelectedSubjectHead(value)}
        items={subjectHeads}
        placeholder={{ label: 'Select Subject Head', value: null }}
        value={selectedSubjectHead}
        style={pickerSelectStyles}
      />

      {/* Summary Modal */}
      <AttendanceSummaryModal
        visible={modalVisible}
        presentCount={presentCount}
        unEnrolledCount={unEnrolledCount}
        unScheduledCount={unScheduledCount}
        onClose={() => {
          setModalVisible(false);
          navigation.goBack(); // ✅ Cancel → back to Overview
        }}
        onShowList={() => {
          setModalVisible(false);
          navigation.navigate('StudentList', {
            teacherName,
            selectedClasses,
            selectedSubjects,
            selectedDivisions,
            students: selectedClasses.flatMap(c => c.students || []),
            subjects,
            divisions,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString(),
          });
        }}
        onSubmit={async () => {
          setModalVisible(false);

          // ✅ Save attendance in SQLite for each class separately
          for (const cls of selectedClasses) {
            await saveAttendanceToSQLite({
              classId: cls.classId,
              className: cls.className,
              teacher: teacherName,
              subjects: selectedSubjects,
              divisions: selectedDivisions,
              students: cls.students || [],
              date: new Date(),
            });
          }

          Alert.alert('Success', 'Attendance submitted successfully');
          navigation.navigate('AttendanceCycle');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#e5e5e5',
  },
  teacherText: { fontSize: 16, marginBottom: 10 },
  label: { alignSelf: 'flex-start', fontWeight: '600', marginTop: 20 },
  multiItem: {
    padding: 10,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    width: 250,
    backgroundColor: '#fff',
  },
  multiItemSelected: {
    backgroundColor: '#d6f0d6',
    borderColor: 'green',
  },
});

const pickerSelectStyles = {
  inputIOS: {
    fontSize: 16,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 8,
    color: 'black',
    paddingRight: 30,
    backgroundColor: '#fff',
    marginTop: 8,
    width: 250,
  },
  inputAndroid: {
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 8,
    color: 'black',
    backgroundColor: '#fff',
    marginTop: 8,
    width: 250,
  },
};

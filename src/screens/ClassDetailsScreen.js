import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PrimaryButton from '../components/common/Button/PrimaryButton';
import DateTimeDisplay from '../components/common/DateTimeDisplay/DateTimeDisplay';
import SelectClassModal from '../components/Modals/SelectClassModal';
import { getTableData } from '../services/DataServiceLocal';

export default function ClassDetails({ navigation ,route }) {
    const { classInfo, ongoingClasses = [], submittedClasses = [] } = route.params;
  const [allClasses, setAllClasses] = useState([]);          // All classes in institute
   const [modalVisible, setModalVisible] = useState(false);  
  // Now classInfo exists
  const classname = classInfo?.className || 'Unknown';
  const teacherName = classInfo?.teacher?.teacherName || 'Unknown';
  const noOfStudent = classInfo?.students?.length || 0;

  useEffect(() => {
    async function loadClasses() {
      const classesData = await getTableData('classes');
      setAllClasses(classesData || []);
    }
    loadClasses();

    // TODO: Load ongoing/submitted classes from parent context or DB
  }, []);

 const handleSubmitClasses = (selectedClasses) => {

    setModalVisible(false);
const enriched = selectedClasses.map(cls => {
    const ongoing = ongoingClasses.find(o => o.classId === cls.classId);
    return ongoing ? ongoing : cls;
  });
  navigation.navigate("Overview", { selectedClasses: enriched });
  };

  return (
    <View style={styles.container}>
      <Text>Class: {classname}</Text>
      <Text>Teacher: {teacherName}</Text>
      <Text>No of Students: {noOfStudent}</Text>

      <Text>Unsubmitted Cycle(s): {ongoingClasses.length}</Text>
      <Text>Submitted Cycle(s):{submittedClasses.length}</Text>

      {/* Pass ongoingClasses to modal */}
      <PrimaryButton title="Click to submit Class" onPress={() => setModalVisible(true)} />
      <SelectClassModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onNext={handleSubmitClasses}
       allClasses={allClasses}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e5e5e5',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 16,
    marginVertical: 8,
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 20,
    paddingHorizontal: 10,
  },
  cycleText: {
    fontSize: 15,
    fontWeight: '600',
  },
});

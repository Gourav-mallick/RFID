import React, { useState } from 'react';
import { View, Modal, FlatList, Text, TouchableOpacity, StyleSheet } from 'react-native';
import PrimaryButton from '../common/Button/PrimaryButton';

export default function SelectClassModal({ visible, onClose, allClasses = [], onNext }) {
  const [selectedIds, setSelectedIds] = useState([]);

  const toggleSelect = (classId) => {
    setSelectedIds(prev =>
      prev.includes(classId)
        ? prev.filter(id => id !== classId)
        : [...prev, classId]
    );
  };

  const handleSubmit = () => {
    const selectedClasses = allClasses.filter(c => selectedIds.includes(c.classId));
    onNext(selectedClasses);
    setSelectedIds([]);
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Select Classes to Submit</Text>
          <FlatList
            data={allClasses}
            keyExtractor={item => item.classId}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.item, selectedIds.includes(item.classId) && styles.selectedItem]}
                onPress={() => toggleSelect(item.classId)}
              >
                <Text>{item.className} </Text>
              </TouchableOpacity>
            )}
          />
          <PrimaryButton title="Submit" onPress={handleSubmit} />
          <PrimaryButton title="Cancel" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex:1, justifyContent:'center', backgroundColor:'rgba(0,0,0,0.5)' },
  modal: { backgroundColor:'#fff', margin:20, borderRadius:10, padding:20, maxHeight:'80%' },
  title: { fontSize:16, fontWeight:'700', marginBottom:10 },
  item: { padding:10, borderBottomWidth:1, borderColor:'#ccc' },
  selectedItem: { backgroundColor:'#d6f0d6' }
});

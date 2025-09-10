import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';


const StartAttandanceCycleScreen = () => {
 const clearAllData = async () => {
  try {
    await AsyncStorage.clear(); // removes everything in AsyncStorage
    console.log("💾 All local data cleared");
  } catch (error) {
    console.error("❌ Error clearing storage:", error);
  }
};


  return (
    <View>
      <Text>StartAttandanceCycleScreen</Text>
      <TouchableOpacity onPress={async () => {
    await clearAllData();
    alert("Local data removed. Restart app to show authentication.");
}} style={styles.button}>
  <Text style={styles.buttonText}>Clear Local Data</Text>
</TouchableOpacity>

    </View>
  )
}

export default StartAttandanceCycleScreen

const styles = StyleSheet.create({
  button: {
    backgroundColor: 'red',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

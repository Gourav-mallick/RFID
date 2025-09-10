import { StyleSheet, Text, View,ActivityIndicator} from 'react-native'
import React,{useContext,useEffect} from 'react'
import { DataContext } from "../context/DataContext";
import { loadData } from "../services/DataService";
const CheckConfigScreen = ({navigation }) => {
const { appData } = useContext(DataContext);


   useEffect(() => {
    const timer = setTimeout(async () => {
      const localData = await loadData();

      if (localData) {
        console.log("💾 Local data exists, start attendance");
        navigation.replace("StartAttendanceCycle");
      } else {
        console.log("❌ No local data, show authentication");
        navigation.replace("ShowAuthentication");
      }
    }, 5000); // 5 second delay

    return () => clearTimeout(timer); // cleanup when component unmounts
  }, [navigation]);



  return (
    <View>
        <ActivityIndicator size="large" style={[styles.container]}/>
      <Text>CheckConfig  just wait...</Text>
    </View>
  )
}

export default CheckConfigScreen

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
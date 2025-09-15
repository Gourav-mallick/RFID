import { StyleSheet, Text, View,ActivityIndicator,Dimensions } from 'react-native'
const { width, height } = Dimensions.get("window");
import React,{useContext,useEffect} from 'react'
import { DataContext } from "../context/DataContext";
import { loadData } from "../services/DataServiceLocal";
const CheckConfigScreen = ({navigation }) => {
const { appData } = useContext(DataContext);


   useEffect(() => {
    const timer = setTimeout(async () => {
      const localData = await loadData();

      if (localData) {
        console.log("💾 Local data exists, start attendance");
        navigation.replace("AttendanceCycle");
      } else {
        console.log("❌ No local data, show authentication");
        navigation.replace("ShowAuthentication2");
      }
    }, 3000); // 5 second delay

    return () => clearTimeout(timer); // cleanup when component unmounts
  }, [navigation]);



  return (
    <View style={styles.container}>
        <ActivityIndicator size={width * 0.15} color="#0000ff" />
      <Text style={styles.text}>CheckConfig  just wait...</Text>
    </View>
  )
}

export default CheckConfigScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",  // vertical center
    alignItems: "center",      // horizontal center
    paddingHorizontal: width * 0.05, // 5% padding
    backgroundColor: "#fff",
  },
  text: {
    marginTop: height * 0.02,  // 2% of screen height
    fontSize: width * 0.045,   // ~4.5% of screen width
    textAlign: "center",
  },
});
// App.js
import React, { useEffect } from 'react';
import { DataProvider } from "./src/context/DataContext";
import { CycleProvider } from "./src/context/CycleContext"
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Screens
import SplashScreen from './src/screens/SplashScreen';
import CheckConfig from "./src/screens/CheckConfigScreen";
import ShowAuthenticationScreen from "./src/screens/ShowAuthenticationScreen";
import PostAuth from "./src/screens/PostAuthOptions";
// import LoginScreen from './src/screens/LoginScreen';
import WriteCardScreen from "./src/screens/WriteCardScreen";
import AttendanceCycleScreen from "./src/screens/AttendanceCycleScreen";
import ClassDetailsScreen from "./src/screens/ClassDetailsScreen";
import OverViewScreen from "./src/screens/OverviewScreen";
import ShowStudentList from "./src/screens/ShowListScreen";
import ShowAuthentication from './src/screens/ShowAuthentication';
import { createTables } from "./src/storage/schema";
import { API_URL } from "./src/services/DataServiceLocal";
import ViewLocalData from "./src/screens/ViewLocalDataScreen";
const Stack = createNativeStackNavigator();

export default function App() {

  useEffect(() => {
  fetch(`${API_URL}/institutes`)
    .then((res) => res.json())
    .then((data) => console.log("✅ Institutes from API:", data))
    .catch((err) => console.error("❌ API fetch failed:", err));
}, []);



  return (
    <CycleProvider>
    <DataProvider>
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
         <Stack.Screen name="ViewLocalData" component={ViewLocalData} />
        <Stack.Screen name="CheckConfig" component={CheckConfig} />
        <Stack.Screen name="ShowAuthentication" component={ShowAuthenticationScreen} />
        <Stack.Screen name="ShowAuthentication2" component={ShowAuthentication} />
        <Stack.Screen name="PostAuth" component={PostAuth} />
      {/* <Stack.Screen name="Login" component={LoginScreen} />  */ } 
        <Stack.Screen name="WriteCardScreen" component={WriteCardScreen} />
        <Stack.Screen name="AttendanceCycle" component={AttendanceCycleScreen} />
        <Stack.Screen name="ClassDetails" component={ClassDetailsScreen} />
        <Stack.Screen name="Overview" component={OverViewScreen} />
         <Stack.Screen name="StudentList" component={ShowStudentList} />
      </Stack.Navigator>
    </NavigationContainer>
    </DataProvider>
    </CycleProvider>
  );
}

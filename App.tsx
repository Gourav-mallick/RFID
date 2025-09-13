// App.js
import React from 'react';
import { DataProvider } from "./src/context/DataContext"
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Screens
import SplashScreen from './src/screens/SplashScreen';
import CheckConfig from "./src/screens/CheckConfigScreen";
import ShowAuthentication from "./src/screens/ShowAuthenticationScreen";
import PostAuth from "./src/screens/PostAuthOptions";
// import LoginScreen from './src/screens/LoginScreen';
import WriteCardScreen from "./src/screens/WriteCardScreen";
import AttendanceCycleScreen from "./src/screens/AttendanceCycleScreen";
import ClassDetailsScreen from "./src/screens/ClassDetailsScreen";
import OverViewScreen from "./src/screens/OverviewScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <DataProvider>
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="CheckConfig" component={CheckConfig} />
        <Stack.Screen name="ShowAuthentication" component={ShowAuthentication} />
        <Stack.Screen name="PostAuth" component={PostAuth} />
      {/* <Stack.Screen name="Login" component={LoginScreen} />  */ } 
        <Stack.Screen name="WriteCardScreen" component={WriteCardScreen} />
        <Stack.Screen name="AttendanceCycle" component={AttendanceCycleScreen} />
        <Stack.Screen name="ClassDetails" component={ClassDetailsScreen} />
        <Stack.Screen name="Overview" component={OverViewScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </DataProvider>
  );
}

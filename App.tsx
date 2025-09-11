// App.js
import React from 'react';
import { DataProvider } from "./src/context/DataContext"
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Screens
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';

import CheckConfig from "./src/screens/CheckConfigScreen";
import StartAttendanceCycle from "./src/screens/StartAttandanceCycleScreen";
import ShowAuthentication from "./src/screens/ShowAuthenticationScreen";
import PostAuth from "./src/screens/PostAuthOptions";
import WriteCardScreen from "./src/screens/WriteCardScreen";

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
        <Stack.Screen name="StartAttendanceCycle" component={StartAttendanceCycle} />
        <Stack.Screen name="ShowAuthentication" component={ShowAuthentication} />
        <Stack.Screen name="PostAuth" component={PostAuth} />
      <Stack.Screen name="Login" component={LoginScreen} />
      
      <Stack.Screen name="WriteCardScreen" component={WriteCardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </DataProvider>
  );
}

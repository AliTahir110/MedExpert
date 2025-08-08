/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useContext, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import Register from './src/screens/Register';
import CodeConfirmation from './src/screens/CodeConfirmation';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './src/screens/Login';
import PatientInfoForm from './src/screens/PatientInfoForm';
import { AppContext, AppProvider } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';
import { getUserData } from './src/Apis/Apis';
import SplashScreen from 'react-native-splash-screen';



const App = () => {

  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return (
    <AppProvider>
    <NavigationContainer>
        <AppNavigator/>
    </NavigationContainer>
  </AppProvider>
  );
};

export default App;

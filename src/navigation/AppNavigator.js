import { View, Text } from 'react-native'
import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext';
import Register from '../screens/Register';
import CodeConfirmation from '../screens/CodeConfirmation';
import Login from '../screens/Login';
import PatientInfoForm from '../screens/PatientInfoForm';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PatientEmergencyForm from '../screens/PatientEmergencyForm';
import PatientHealthForm from '../screens/PatientHealthForm';
import HealthSevAssessment from '../screens/Assesments/HealthSevAssessment';
import AssessmentResult from '../screens/Assesments/AssessmentResult';
import HomeScreen from '../screens/HomeScreen';
import BookAppointment from '../screens/BookAppointment';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {

    const { state } = useContext(AppContext);

  return (
    <Stack.Navigator initialRouteName="Register">
    <Stack.Screen name="Register" component={Register} options={{
      headerShown: false
    }} />
    <Stack.Screen name="CodeConfirmations" component={CodeConfirmation} options={{
      headerShown: false
    }} />
    <Stack.Screen name="Login" component={Login} options={{
      headerShown: false
    }} />
    <Stack.Screen name="PatientInfoForm" component={PatientInfoForm} options={{
      headerShown: false
    }} />
    <Stack.Screen name="PatientEmergencyForm" component={PatientEmergencyForm} options={{
      headerShown: false
    }} />
    <Stack.Screen name="PatientHealthForm" component={PatientHealthForm} options={{
      headerShown: false
    }} />
    <Stack.Screen name="HealthSevAssessment" component={HealthSevAssessment} options={{
      headerShown: false
    }} />
    <Stack.Screen name="AssessmentResult" component={AssessmentResult} options={{
      headerShown: false
    }} />
    <Stack.Screen name="HomeScreen" component={HomeScreen} options={{
      headerShown: false
    }} />
    <Stack.Screen name="BookAppointment" component={BookAppointment} options={{
      headerShown: false
    }} />
  </Stack.Navigator>
  )
}

export default AppNavigator
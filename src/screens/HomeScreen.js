import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

const HomeScreen = ({ navigation }) => {
  // Function to handle button presses
  const handleHealthSeverityAssessment = () => {
    // Navigate to Health Severity Assessment screen
    navigation.navigate('HealthSevAssessment'); // Change to your actual route
  };

  const handleBookAppointment = () => {
    // Navigate to Book Appointment screen
    navigation.navigate('BookAppointment'); // Change to your actual route
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to MedXpert</Text>
      <CustomButton
        title="Health Severity Assessment"
        onPress={handleHealthSeverityAssessment}
      />
      <View style={{height: 20}} ></View>
      <CustomButton
        title="Book Appointment"
        onPress={handleBookAppointment}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0', // Background color
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30, // Space between title and buttons
    textAlign: 'center',
  },
});

export default HomeScreen;

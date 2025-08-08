import { View, Text, SafeAreaView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { BasicStyles } from '../../constants/Styles';
import Heading from '../../components/Heading';
import { AppFonts } from '../../constants/Utils';

const AssessmentResult = ({ navigation, route }) => {
  const { predicted_severity } = route.params;

  let severityMessage;
  let severityImage;

  switch (predicted_severity) {
    case "High":
      severityMessage = "We have registered your assessment results. Your condition is at High Risk. You can now book an immediate appointment with NHS for urgent assistance.";
      severityImage = require("../../../assets/images/high.png");
      break;

    case "Moderate":
      severityMessage = "Your assessment results indicate a Moderate Risk. We recommend scheduling an appointment with NHS soon. You will be assigned a moderate-priority slot.";
      severityImage = require("../../../assets/images/moderate.png");
      break;

    default:
      severityMessage = "Your assessment results show a Low Risk level. An appointment with NHS can still be booked, but it may be scheduled for a later date based on availability.";
      severityImage = require("../../../assets/images/mild.png"); // Assuming you have a low severity image
      break;

  }

  return (
    <SafeAreaView style={[BasicStyles.container, styles.container]}>
      <Heading title="Health Severity Report" _styles={styles.heading} />

      <Image source={severityImage} style={styles.image} />

      <Text style={styles.riskText}>
        Your condition  at <Text style={styles.boldRiskText}>{predicted_severity} risk.</Text>
      </Text>

      <Text style={styles.descriptionText}>
        {severityMessage}
      </Text>

      {predicted_severity === "High" && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('HomeScreen')}
        >
          <Text style={styles.buttonText}>Book Appointment</Text>
        </TouchableOpacity>
      )}
      {predicted_severity === "Moderate" && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('HomeScreen')}
        >
          <Text style={styles.buttonText}>Schedule Appointment</Text>
        </TouchableOpacity>
      )}
      {predicted_severity === "Low" && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('HomeScreen')}
        >
          <Text style={styles.buttonText}>Book Appointment (Later)</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 25,
    fontFamily: AppFonts.poppinsBold,
    color: '#1a1a1a',
    textAlign: 'center',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 20,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  image: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    marginVertical: 20,
  },
  riskText: {
    fontSize: 20,
    color: '#d9534f',
    fontFamily: AppFonts.poppinsSemiBold,
    textAlign: 'center',
    marginBottom: 10,
  },
  boldRiskText: {
    fontFamily: AppFonts.poppinsBold,
    color: '#d9534f',
  },
  descriptionText: {
    fontSize: 16,
    fontFamily: AppFonts.poppinsRegular,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 30,
    lineHeight: 24,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#5cb85c',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: AppFonts.poppinsBold,
    textAlign: 'center',
  },
});

export default AssessmentResult;
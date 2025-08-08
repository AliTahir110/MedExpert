import { View, Text, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { BasicStyles } from '../../constants/Styles';
import InputField from '../../components/InputField';

const VitalSigns = (props) => {
  const { healthSeverityAssessment, setHealthSeverityAssessment } = props;

  // State variables for each vital sign
  const [temperature, setTemperature] = useState('');
  const [heartRate, setHeartRate] = useState('');
  const [bloodPressure, setBloodPressure] = useState('');
  const [respiratoryRate, setRespiratoryRate] = useState('');
  const [oxygenSaturation, setOxygenSaturation] = useState('');

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={BasicStyles.subheading}>Vital Signs Assessment</Text>

      {/* Temperature Input */}
      <Text style={BasicStyles.subheading}>Temperature (°F)</Text>
      <InputField
        keyboardType='decimal-pad'
        placeholder="e.g: 98.6"
        value={temperature}
        onChangeText={(text) => {
          setTemperature(text);
          setHealthSeverityAssessment({ ...healthSeverityAssessment, temperature: text });
        }}
        style={{ marginBottom: 10, marginTop: 10 }}
      />

      {/* Heart Rate Input */}
      <Text style={BasicStyles.subheading}>Heart Rate (bpm)</Text>
      <InputField
        keyboardType='number-pad'
        placeholder="e.g: 72"
        value={heartRate}
        onChangeText={(text) => {
          setHeartRate(text);
          setHealthSeverityAssessment({ ...healthSeverityAssessment, heartRate: text });
        }}
        style={{ marginBottom: 10, marginTop: 10 }}
      />

      {/* Blood Pressure Input */}
      <Text style={BasicStyles.subheading}>Blood Pressure (mmHg)</Text>
      <InputField
        placeholder="e.g: 120"
        value={bloodPressure}
        onChangeText={(text) => {
          setBloodPressure(text);
          setHealthSeverityAssessment({ ...healthSeverityAssessment, bloodPressure: text });
        }}
        style={{ marginBottom: 10, marginTop: 10 }}
      />

      {/* Respiratory Rate Input */}
      <Text style={BasicStyles.subheading}>Respiratory Rate (breaths/min)</Text>
      <InputField
        keyboardType='number-pad'
        placeholder="e.g: 16"
        value={respiratoryRate}
        onChangeText={(text) => {
          setRespiratoryRate(text);
          setHealthSeverityAssessment({ ...healthSeverityAssessment, respiratoryRate: text });
        }}
        style={{ marginBottom: 10, marginTop: 10 }}
      />

      {/* Oxygen Saturation Input */}
      <Text style={BasicStyles.subheading}>Oxygen Saturation (%)</Text>
      <InputField
        keyboardType='number-pad'
        placeholder="e.g: 98"
        value={oxygenSaturation}
        onChangeText={(text) => {
          setOxygenSaturation(text);
          setHealthSeverityAssessment({ ...healthSeverityAssessment, oxygenSaturation: text });
        }}
        style={{ marginBottom: 10, marginTop: 10 }}
      />
    </ScrollView>
  );
};

export default VitalSigns;

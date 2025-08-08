import { View, Text } from 'react-native';
import React, { useState } from 'react';
import CustomDropdown from '../../components/CustomDropdown';
import SubHeading from '../../components/SubHeading';
import { BasicStyles } from '../../constants/Styles';
import { AppFonts, convertToBool } from '../../constants/Utils';

const NeurologicalMentalHealthConditions = (props) => {
  const { healthSeverityAssessment, setHealthSeverityAssessment } = props;

  // State variables for neurological/mental health conditions
  const [migraineVal, setMigraineVal] = useState(null);
  const [depressionVal, setDepressionVal] = useState(null);
  const [anxietyVal, setAnxietyVal] = useState(null);

  // Dropdown options for Yes/No questions
  const yesNoOptions = [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' }
  ];

  return (
    <View nestedScrollEnabled={true} style={{ padding: 20 }}>
      <SubHeading _styles={{ fontFamily: AppFonts.poppinsBold, fontSize: 18 }} text='Neurological/Mental Health Conditions' />

      {/* Migraine Question */}
      <Text style={BasicStyles.subheading}>Do you have Migraines?</Text>
      <CustomDropdown
        zIndex={2}
        value={migraineVal}
        setValue={setMigraineVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Migraine Value:", convertToBool(item?.value));

          setHealthSeverityAssessment({...healthSeverityAssessment, hasMigraine: convertToBool(item?.value)});

        }}
      />

      {/* Depression Question */}
      <Text style={BasicStyles.subheading}>Do you have Depression?</Text>
      <CustomDropdown
        value={depressionVal}
        setValue={setDepressionVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Depression Value:", convertToBool(item?.value));

          setHealthSeverityAssessment({...healthSeverityAssessment, hasDepression: convertToBool(item?.value)});

        }}
      />

      {/* Anxiety Question */}
      <Text style={BasicStyles.subheading}>Do you have Anxiety?</Text>
      <CustomDropdown
        value={anxietyVal}
        setValue={setAnxietyVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Anxiety Value:", convertToBool(item?.value));

          setHealthSeverityAssessment({...healthSeverityAssessment, hasAnxiety: convertToBool(item?.value)});

        }}
      />
    </View>
  );
};

export default NeurologicalMentalHealthConditions;

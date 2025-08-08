import { View, Text } from 'react-native';
import React, { useState } from 'react';
import CustomDropdown from '../../components/CustomDropdown';
import SubHeading from '../../components/SubHeading';
import { BasicStyles } from '../../constants/Styles';
import { AppFonts, convertToBool } from '../../constants/Utils';

const RespiratoryCondition = (props) => {
  const { healthSeverityAssessment, setHealthSeverityAssessment } = props;

  // State variables for respiratory conditions
  const [asthmaVal, setAsthmaVal] = useState(null);
  const [copdVal, setCopdVal] = useState(null);

  // Dropdown options for Yes/No questions
  const yesNoOptions = [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' }
  ];

  return (
    <View nestedScrollEnabled={true} style={{ padding: 20 }}>
      <SubHeading _styles={{ fontFamily: AppFonts.poppinsBold, fontSize: 18 }} text='Respiratory Condition' />

      {/* Asthma Question */}
      <Text style={BasicStyles.subheading}>Do you have Asthma?</Text>
      <CustomDropdown
        zIndex={2}
        value={asthmaVal}
        setValue={setAsthmaVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Asthma Value:", convertToBool(item?.value));
          setHealthSeverityAssessment({...healthSeverityAssessment, asthmaVal: convertToBool(item?.value)});

        }}
      />

      {/* COPD Question */}
      <Text style={BasicStyles.subheading}>Do you have COPD (Chronic Obstructive Pulmonary Disease)?</Text>
      <CustomDropdown
        value={copdVal}
        setValue={setCopdVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("COPD Value:", convertToBool(item?.value));
          setHealthSeverityAssessment({...healthSeverityAssessment, copdVal: convertToBool(item?.value)});

        }}
      />
    </View>
  );
};

export default RespiratoryCondition;

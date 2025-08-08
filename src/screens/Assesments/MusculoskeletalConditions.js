import { View, Text } from 'react-native';
import React, { useState } from 'react';
import CustomDropdown from '../../components/CustomDropdown';
import SubHeading from '../../components/SubHeading';
import { BasicStyles } from '../../constants/Styles';
import { AppFonts, convertToBool } from '../../constants/Utils';

const MusculoskeletalConditions = (props) => {
  const { healthSeverityAssessment, setHealthSeverityAssessment } = props;

  // State variables for musculoskeletal conditions
  const [arthritisVal, setArthritisVal] = useState(null);
  const [rheumatoidArthritisVal, setRheumatoidArthritisVal] = useState(null);
  const [backPainVal, setBackPainVal] = useState(null);
  const [osteoporosisVal, setOsteoporosisVal] = useState(null);

  // Dropdown options for Yes/No questions
  const yesNoOptions = [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' }
  ];

  return (
    <View nestedScrollEnabled={true} style={{ padding: 20 }}>
      <SubHeading _styles={{ fontFamily: AppFonts.poppinsBold, fontSize: 18 }} text='Musculoskeletal Conditions' />

      {/* Arthritis Question */}
      <Text style={BasicStyles.subheading}>Do you have Arthritis?</Text>
      <CustomDropdown
        zIndex={2}
        value={arthritisVal}
        setValue={setArthritisVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Arthritis Value:", convertToBool(item?.value));
          setHealthSeverityAssessment({...healthSeverityAssessment, hasArthritis: convertToBool(item?.value)});

        }}
      />

      {/* Rheumatoid Arthritis Question */}
      <Text style={BasicStyles.subheading}>Do you have Rheumatoid Arthritis?</Text>
      <CustomDropdown
        value={rheumatoidArthritisVal}
        setValue={setRheumatoidArthritisVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Rheumatoid Arthritis Value:", convertToBool(item?.value));
          setHealthSeverityAssessment({...healthSeverityAssessment, hasRheumatoidArthritis: convertToBool(item?.value)});

        }}
      />

      {/* Back Pain Question */}
      <Text style={BasicStyles.subheading}>Do you have Back Pain?</Text>
      <CustomDropdown
        value={backPainVal}
        setValue={setBackPainVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Back Pain Value:", convertToBool(item?.value));
          setHealthSeverityAssessment({...healthSeverityAssessment, hasBackPain: convertToBool(item?.value)});

        }}
      />

      {/* Osteoporosis Question */}
      <Text style={BasicStyles.subheading}>Do you have Osteoporosis?</Text>
      <CustomDropdown
        value={osteoporosisVal}
        setValue={setOsteoporosisVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Osteoporosis Value:", convertToBool(item?.value));
          setHealthSeverityAssessment({...healthSeverityAssessment, hasOsteoporosis: convertToBool(item?.value)});

        }}
      />
    </View>
  );
};

export default MusculoskeletalConditions;

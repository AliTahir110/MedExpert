import { View, Text } from 'react-native';
import React, { useState } from 'react';
import CustomDropdown from '../../components/CustomDropdown';
import SubHeading from '../../components/SubHeading';
import { BasicStyles } from '../../constants/Styles';
import { AppFonts, convertToBool } from '../../constants/Utils';

const AllergyCondition = (props) => {
  const { healthSeverityAssessment, setHealthSeverityAssessment } = props;

  // State variables for allergies
  const [allergyVal, setAllergyVal] = useState(null);
  const [seasonalAllergyVal, setSeasonalAllergyVal] = useState(null);

  // Dropdown options for Yes/No questions
  const yesNoOptions = [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' }
  ];

  return (
    <View nestedScrollEnabled={true} style={{ padding: 20 }}>
      <SubHeading _styles={{ fontFamily: AppFonts.poppinsBold, fontSize: 18 }} text='Allergy Condition' />

      {/* Allergies Question */}
      <Text style={BasicStyles.subheading}>Do you have any allergies?</Text>
      <CustomDropdown
        zIndex={2}
        value={allergyVal}
        setValue={setAllergyVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Allergy Value:", convertToBool(item?.value));
          setHealthSeverityAssessment({...healthSeverityAssessment, hasAllergies: convertToBool(convertToBool(item?.value))});


        }}
      />

      {/* Seasonal Allergies Question */}
      <Text style={BasicStyles.subheading}>Do you have Seasonal Allergies?</Text>
      <CustomDropdown
        value={seasonalAllergyVal}
        setValue={setSeasonalAllergyVal}
        items={yesNoOptions}
        onSelectItem={(item) => {
          console.log("Seasonal Allergy Value:", convertToBool(item?.value));
          setHealthSeverityAssessment({...healthSeverityAssessment, hasSeasonalAllergies: convertToBool(item?.value)});


        }}
      />
    </View>
  );
};

export default AllergyCondition;

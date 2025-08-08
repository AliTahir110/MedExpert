import { View, Text, ScrollView } from 'react-native'
import React, { forwardRef, useState } from 'react'
import SubHeading from '../../components/SubHeading'
import InputField from '../../components/InputField'
import { BasicStyles } from '../../constants/Styles'
import CustomDropdown from '../../components/CustomDropdown'
import { AppFonts, convertToBool } from '../../constants/Utils'

const ChronicCondition = (props) => {
  const {healthSeverityAssessment, setHealthSeverityAssessment} = props
    const [chronicVal, setChronicVal] = useState(null);
    const [diabVal, setDiabVal] = useState(null);
    const [hyperVal, setHyperVal] = useState(null);
    const [obesityVal, setObesityVal] = useState(null);
    const [heartVal, setHeartVal] = useState(null);
    const [chronicArray, setChronicArray] = useState([
      { label: 'Yes', value: 'yes' },
      { label: 'No', value: 'no' }
    ]);
    const yesNoOptions = [
        { label: 'Yes', value: 'yes' },
        { label: 'No', value: 'no' }
      ];


      const handleChronicChange = (val) => {
        setChronicVal(val);
        console.log("AAA : ", val)

      };

  return (
    <View nestedScrollEnabled={true}>
      <View nestedScrollEnabled={true}>
      <SubHeading _styles={{ fontFamily: AppFonts.poppinsBold, fontSize: 18 }} text='Chronic Condition' />
        <Text style={BasicStyles.subheading}>Do you have a chronic condition?</Text>
        <View style={{ zIndex: 5 }}>
        <CustomDropdown
  value={chronicVal}
  setValue={handleChronicChange} // Update the local state
  items={yesNoOptions}
  dropDownContainerStyle={{ zIndex: 5, elevation: 5 }}
  onSelectItem={(item) => {
    console.log("Taha",convertToBool(item?.value));
      setHealthSeverityAssessment({...healthSeverityAssessment, isChronic: convertToBool(item?.value)});
  }}
/>

        </View>

        {chronicVal === "yes" && (
          <View>
            {/* Type 2 Diabetes Question */}
            <Text style={BasicStyles.subheading}>Do you have Type 2 Diabetes?</Text>
            <View style={{ zIndex: 4 }}>
              <CustomDropdown
                value={diabVal}
                setValue={setDiabVal}
                items={yesNoOptions}
                dropDownContainerStyle={{ zIndex: 4, elevation: 4 }}
                onSelectItem={(item) => {
                  console.log("Taha2 ",convertToBool(item?.value));
                  setHealthSeverityAssessment({...healthSeverityAssessment, isDiab: convertToBool(item?.value)});

                }}
              />
            </View>

            {/* Hypertension Question */}
            <Text style={BasicStyles.subheading}>Do you have Hypertension?</Text>
            <View style={{ zIndex: 3 }}>
              <CustomDropdown
                value={hyperVal}
                setValue={setHyperVal}
                items={yesNoOptions}
                dropDownContainerStyle={{ zIndex: 3, elevation: 3 }}
                onSelectItem={(item) => {
                  console.log("Taha3 ",convertToBool(item?.value));
                  setHealthSeverityAssessment({...healthSeverityAssessment, hyperVal: convertToBool(item?.value)});

                }}
              />
            </View>

            {/* Obesity Question */}
            <Text style={BasicStyles.subheading}>Are you affected by Obesity?</Text>
            <View style={{ zIndex: 2 }}>
              <CustomDropdown
                value={obesityVal}
                setValue={setObesityVal}
                items={yesNoOptions}
                dropDownContainerStyle={{ zIndex: 2, elevation: 2 }}
                onSelectItem={(item) => {
                  console.log("Taha4 ",convertToBool(item?.value));
                  setHealthSeverityAssessment({...healthSeverityAssessment, obesityVal: convertToBool(item?.value)});

                }}
              />
            </View>

            {/* Heart Disease Question */}
            <Text style={BasicStyles.subheading}>Do you have Heart Disease?</Text>
            <View style={{ zIndex: 1 }}>
              <CustomDropdown
                value={heartVal}
                setValue={setHeartVal}
                items={yesNoOptions}
                dropDownContainerStyle={{ zIndex: 1, elevation: 1 }}
                onSelectItem={(item) => {
                  console.log("Taha5 ",convertToBool(item?.value));
                  setHealthSeverityAssessment({...healthSeverityAssessment, heartVal: convertToBool(item?.value)});

                }}
              />
            </View>
          </View>
        )}
      </View>
    </View>
  );
};


export default ChronicCondition
import { View, Text, SafeAreaView } from 'react-native'
import React, { useContext, useState } from 'react'
import { BasicStyles } from '../../constants/Styles'
import Heading from '../../components/Heading'
import SubHeading from '../../components/SubHeading'
import CustomButton from '../../components/CustomButton'
import Age from './Age'
import ChronicCondition from './ChronicCondition'
import RespiratoryCondition from './RespiratoryCondition'
import { AppContext } from '../../context/AppContext'
import AllergyCondition from './AllergyCondition'
import NeurologicalMentalHealthConditions from './NeurologicalMentalHealthConditions'
import MusculoskeletalConditions from './MusculoskeletalConditions'
import VitalSigns from './VitalSigns'
import { checkSeverity } from '../../Apis/Apis'
import { useNavigation } from '@react-navigation/native'
import { Theme } from '../../constants/Utils'

const HealthSevAssessment = () => {
    const [count, setCount] = useState(0)
    const {state, setHealthSeverityAssessment} = useContext(AppContext)
    const {healthSeverityAssessment} = state
    const navigation = useNavigation()
    const forms = [
    <Age healthSeverityAssessment={healthSeverityAssessment} setHealthSeverityAssessment={setHealthSeverityAssessment}  />,
    <ChronicCondition  healthSeverityAssessment={healthSeverityAssessment} setHealthSeverityAssessment={setHealthSeverityAssessment} />,
    <RespiratoryCondition  healthSeverityAssessment={healthSeverityAssessment} setHealthSeverityAssessment={setHealthSeverityAssessment}/>,
    <AllergyCondition healthSeverityAssessment={healthSeverityAssessment} setHealthSeverityAssessment={setHealthSeverityAssessment}/>,
    <NeurologicalMentalHealthConditions healthSeverityAssessment={healthSeverityAssessment} setHealthSeverityAssessment={setHealthSeverityAssessment}/>,
    <  MusculoskeletalConditions healthSeverityAssessment={healthSeverityAssessment} setHealthSeverityAssessment={setHealthSeverityAssessment}/>,
    <  VitalSigns healthSeverityAssessment={healthSeverityAssessment} setHealthSeverityAssessment={setHealthSeverityAssessment}/>
   ]

    return (
        <SafeAreaView style={BasicStyles.container} >
            <Text
            style={{marginLeft: 10, color: Theme.primaryColor, fontSize: 16}}
            onPress={()=>navigation.goBack()} >Back</Text>
            <Heading title='Health Severity Assessment' />
            <SubHeading text='Prioritizing NHS appointments for patients with higher severity' />
            <View style={{ height: '70%', width: "100%" }}>
                {
                    forms[count]
                }
            </View>
            <CustomButton title={ count === 6 ? "Complete" : "Next"} onPress={()=>{
                if(count < 6){
                    setCount(prev => prev+1)
                }else if(count === 6){
                    const savedData = state?.healthSeverityAssessment;
                    console.log("AAASSS " , savedData)
                    checkSeverity("/api/predict/severity",
                        {
                            age: savedData?.age || 0,
                            chronic_condition: savedData?.isChronic || 0,
                            asthma: savedData?.asthmaVal || 0,
                            allergies: savedData?.hasAllergies || 1,
                            hypertension: savedData?.hyperVal || 0,
                            migraine: savedData?.hasMigraine || 1,
                            type_2_diabetes: savedData?.isDiab || 0,
                            seasonal_allergies: savedData?.hasSeasonalAllergies || 0,
                            depression: savedData?.hasDepression || 1,
                            anxiety: savedData?.hasAnxiety || 0,
                            arthritis: savedData?.hasArthritis || 0,
                            copd: savedData?.copdVal || 0,
                            obesity: savedData?.obesityVal || 1,
                            back_pain: savedData?.hasBackPain || 0,
                            acne: 0,
                            heart_disease: savedData?.heartVal || 0,
                            rheumatoid_arthritis: savedData?.hasRheumatoidArthritis || 0,
                            flu: 0,
                            hypothyroidism: 0,
                            glaucoma: 0,
                            ulcers: 0,
                            acid_reflux: 0,
                            high_cholesterol: 0,
                            osteoporosis: savedData?.hasOsteoporosis || 0,
                            temperature: savedData?.temperature || 98.6,
                            heart_rate: savedData?.heartRate || 72,
                            blood_pressure: savedData?.bloodPressure || 0,
                            respiratory_rate: savedData?.respiratoryRate || 16,
                            oxygen_saturation: savedData?.oxygenSaturation || 98
                        }).then(res =>{
                        console.log("RESP : ", res.data)
                        navigation.navigate("AssessmentResult", {predicted_severity: res?.data?.predicted_severity})
                    }).catch(error =>{
                        console.log("ERROR : ", error)
                    })
                }
            }}/>
        </SafeAreaView>
    )
}

export default HealthSevAssessment

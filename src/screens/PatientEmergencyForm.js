import { View, Text, SafeAreaView, ScrollView, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import Heading from '../components/Heading'
import { AppFonts, Theme } from '../constants/Utils'
import InputField from '../components/InputField'
import CustomButton from '../components/CustomButton'
import SubHeading from '../components/SubHeading'

const PatientEmergencyForm = ({navigation, route}) => {
    const personalInfo = route.params;
    console.log("AAAA : ", personalInfo)
    const [height, setHeight] = useState('')
    const [weight, setWeight] = useState('')
    const [emergencyContactName, setEmergencyContactName] = useState('')
    const [emergencyContactNum, setEmergencyContactNum] = useState('')
    const [relationship, setRelationship] = useState('')
    const [error, setErrors] = useState({
        height:'',
        weight:'',
        emergencyContactName:'',
        emergencyContactNum:'',
        relationship:'',
      });

      const clearErrors = () => {
        setErrors({
            height:'',
            weight:'',
            emergencyContactName:'',
            emergencyContactNum:'',
            relationship:'',
        })
      }

      const promptError = (objKey, message) => {
        setErrors(prevErrors => ({
          ...prevErrors,
          [objKey]: message
        }));
      };

    const handleContinue = () =>{

        if(height === ""){
            promptError("height", "Please enter your height");
          }else if(weight === ""){
            promptError("weight", "Please enter your weight");
          }else if(emergencyContactName === ""){
            promptError("emergencyContactName", "Please enter the emergency contact name");
          }else if(emergencyContactNum === ""){
            promptError("emergencyContactNum", "Please enter the emergency contact number");
          }else if(relationship === ""){
            promptError("relationship", "Please enter the relation with patient");
          }else{
            navigation.navigate("PatientHealthForm", {
                personalInfo: personalInfo,
                emergencyInfo: {
                    height:height,
                    weight:weight,
                    emergencyContactName:emergencyContactName,
                    emergencyContactNum:emergencyContactNum,
                    relationship:relationship,
                  }
            })
          }
    }
    return (
    <SafeAreaView style={styles.container} >
        <Heading title='Your Health Info' />
        <SubHeading text="Provide with your personal details and emergency contact" />
        <ScrollView>
        <Text style={styles.subheading}>Height</Text>
        <InputField
            placeholder="e.g: 168cm"
            value={height}
            onChangeText={(text) =>{
            setHeight(text)
            clearErrors()
            }}
            style={{ marginBottom: 10, marginTop: 10 }}
            error={error?.height ?? ""}
            />
        <Text style={styles.subheading}>Weight</Text>
        <InputField
            placeholder="e.g: 55KG"
            value={weight}
            onChangeText={(text) =>{
            setWeight(text)
            clearErrors()
            }}
            style={{ marginBottom: 10, marginTop: 10 }}
            error={error?.weight ?? ""}
            />
        <Text style={styles.subheading}>Emergency Contact Name</Text>
        <InputField
            placeholder="e.g: Doe"
            value={emergencyContactName}
            onChangeText={(text) =>{
            setEmergencyContactName(text)
            clearErrors()
            }}
            style={{ marginBottom: 10, marginTop: 10 }}
            error={error?.emergencyContactName ?? ""}
            />
        <Text style={styles.subheading}>Emergency Contact Number</Text>
        <InputField
            placeholder="e.g: 07123456789"
            value={emergencyContactNum}
            onChangeText={(text) =>{
            setEmergencyContactNum(text)
            clearErrors()
            }}
            style={{ marginBottom: 10, marginTop: 10 }}
            error={error?.emergencyContactNum ?? ""}
            />
        <Text style={styles.subheading}>Relationship with patient</Text>
        <InputField
            placeholder="e.g: Son OR Brother OR Father"
            value={relationship}
            onChangeText={(text) =>{
            setRelationship(text)
            clearErrors()
            }}
            style={{ marginBottom: 10, marginTop: 10 }}
            error={error?.relationship ?? ""}
            />
        <CustomButton
        title={"Continue"}
        onPress={handleContinue}
        />
        </ScrollView>
    </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: Theme.white
    },
    subheading:{
        marginHorizontal: 10,
        fontSize: 16,
        color: Theme.black,
        fontFamily: AppFonts.poppinsRegular
      }
})

export default PatientEmergencyForm
import { View, Text, SafeAreaView, ScrollView, StyleSheet } from 'react-native'
import React, { useContext, useState } from 'react'
import Heading from '../components/Heading'
import SubHeading from '../components/SubHeading'
import { AppFonts, Theme } from '../constants/Utils'
import InputField from '../components/InputField'
import CustomButton from '../components/CustomButton'
import { useNavigation } from '@react-navigation/native'
import { AppContext } from '../context/AppContext'

const PatientHealthForm = () => {
    const navigation = useNavigation()
    const [allergies, setAllergies] = useState('')
    const [currentMedications, setCurrentMedications] = useState('')
    const [pastMedicalHistory, setPastMedicalHistory] = useState('')
    const [surgicalHistory, setSurgicalHistory] = useState('')
    const [familyMedicalHistory, setFamilyMedicalHistory] = useState('')
    const [lifestyleAndSocialHistory, setLifestyleAndSocialHistory] = useState('')
    const [reproductiveHistory, setReproductiveHistory] = useState('')
    const {login} = useContext(AppContext)
    const [error, setErrors] = useState({
        allergies: '',
        currentMedications: '',
        pastMedicalHistory: '',
        surgicalHistory: '',
        familyMedicalHistory: '',
        lifestyleAndSocialHistory: '',
        reproductiveHistory: ''
    });

    const clearErrors = () => {
        setErrors({
            allergies: '',
            currentMedications: '',
            pastMedicalHistory: '',
            surgicalHistory: '',
            familyMedicalHistory: '',
            lifestyleAndSocialHistory: '',
            reproductiveHistory: ''
        })
    }

    const handleOnPress = () => {
        navigation.navigate("HomeScreen")
    }

    return (
        <SafeAreaView style={styles.container}>
            <Heading title='Your Health Info' />
            <SubHeading text="We need your previous health record to give you treatment accordingly." />
            <ScrollView>
                <Text style={styles.subheading}>Allergies</Text>
                <InputField
                    placeholder="e.g: Peanuts, Pollen"
                    value={allergies}
                    onChangeText={(text) => {
                        setAllergies(text)
                        clearErrors()
                    }}
                    style={{ marginBottom: 10, marginTop: 10 }}
                    error={error?.allergies ?? ""}
                />
                <Text style={styles.subheading}>Current Medications</Text>
                <InputField
                    placeholder="e.g: Aspirin"
                    value={currentMedications}
                    onChangeText={(text) => {
                        setCurrentMedications(text)
                        clearErrors()
                    }}
                    style={{ marginBottom: 10, marginTop: 10 }}
                    error={error?.currentMedications ?? ""}
                />
                <Text style={styles.subheading}>Past Medical History</Text>
                <InputField
                    placeholder="e.g: Hypertension"
                    value={pastMedicalHistory}
                    onChangeText={(text) => {
                        setPastMedicalHistory(text)
                        clearErrors()
                    }}
                    style={{ marginBottom: 10, marginTop: 10 }}
                    error={error?.pastMedicalHistory ?? ""}
                />
                <Text style={styles.subheading}>Surgical History</Text>
                <InputField
                    placeholder="e.g: Appendectomy in 2015"
                    value={surgicalHistory}
                    onChangeText={(text) => {
                        setSurgicalHistory(text)
                        clearErrors()
                    }}
                    style={{ marginBottom: 10, marginTop: 10 }}
                    error={error?.surgicalHistory ?? ""}
                />
                <Text style={styles.subheading}>Family Medical History</Text>
                <InputField
                    placeholder="e.g: Father had diabetes etc"
                    value={familyMedicalHistory}
                    onChangeText={(text) => {
                        setFamilyMedicalHistory(text)
                        clearErrors()
                    }}
                    style={{ marginBottom: 10, marginTop: 10 }}
                    error={error?.familyMedicalHistory ?? ""}
                />
                <Text style={styles.subheading}>Lifestyle and Social History</Text>
                <InputField
                    placeholder="e.g: Smoking, Alcohol consumption"
                    value={lifestyleAndSocialHistory}
                    onChangeText={(text) => {
                        setLifestyleAndSocialHistory(text)
                        clearErrors()
                    }}
                    style={{ marginBottom: 10, marginTop: 10 }}
                    error={error?.lifestyleAndSocialHistory ?? ""}
                />
                <Text style={styles.subheading}>Reproductive History</Text>
                <InputField
                    placeholder="e.g: Pregnancies, Menstrual history"
                    value={reproductiveHistory}
                    onChangeText={(text) => {
                        setReproductiveHistory(text)
                        clearErrors()
                    }}
                    style={{ marginBottom: 10, marginTop: 10 }}
                    error={error?.reproductiveHistory ?? ""}
                />
                <CustomButton title={"Submit"} onPress={handleOnPress} />
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.white
    },
    subheading: {
        marginHorizontal: 10,
        fontSize: 16,
        color: Theme.black,
        fontFamily: AppFonts.poppinsRegular
    }
})

export default PatientHealthForm

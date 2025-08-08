import { View, Text, SafeAreaView, StyleSheet, ScrollView } from 'react-native'
import React, { useState } from 'react'
import Heading from '../components/Heading'
import SubHeading from '../components/SubHeading'
import { AppFonts, Theme } from '../constants/Utils'
import InputField from '../components/InputField'
import CustomButton from '../components/CustomButton'

const PatientInfoForm = ({navigation, route}) => {
  const {email, password } = route.params

  const [fname, setFName] = useState('')
  const [dob, setDob] = useState('')
  const [gender, setGender] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [error, setErrors] = useState({
    name: '',
    dob:'',
    email: '',
    password: '',
    gender:'',
    phone:'',
    address:''
  });

  const clearErrors = () => {
    setErrors({
      name: '',
      dob:'',
      email: '',
      password: '',
      gender:'',
      phone:'',
      address:''
    })
  }

  const promptError = (objKey, message) => {
    setErrors(prevErrors => ({
      ...prevErrors,
      [objKey]: message
    }));
  };

  const handleContinue = () =>{
    if(fname === ""){
      promptError("name", "Please enter full name");
    }else if(dob === ""){
      promptError("dob", "Please enter date of birth");
    }else if(gender === ""){
      promptError("gender", "Please enter date of birth");
    }else if(phone === ""){
      promptError("phone", "Please enter phone number");
    }else if(address === ""){
      promptError("address", "Please enter the address");
    }else{
      navigation.navigate("PatientEmergencyForm", {
        name: fname,
        dob: dob,
        email: email,
        password: password,
        gender: gender,
        phone: phone,
        address: address
      });
    }
  }

  return (
   <SafeAreaView style={styles.container} >
    <Heading title='Your Health Info' />
    <SubHeading text="Your health is your key asset so, we need to gather your details to help you with more carefully" />
    <ScrollView>
    <Text style={styles.subheading}>Full Name</Text>
      <InputField
                placeholder="john Doe"
                value={fname}
                onChangeText={(text) =>{
                  setFName(text)
                  clearErrors()
                }}
                style={{ marginBottom: 10, marginTop: 10 }}
                error={error?.name ?? ""}
                />
      <Text style={styles.subheading}>Date of Birth</Text>
      <InputField
                placeholder="dd-mm-yyyy"
                value={dob}
                onChangeText={(text) =>{
                  setDob(text)
                  clearErrors()
                }}
                style={{ marginBottom: 10, marginTop: 10 }}
                error={error?.dob ?? ""}
                />
      <Text style={styles.subheading}>Gender</Text>
      <InputField
                placeholder="Male OR Female OR Other"
                value={gender}
                onChangeText={(text) =>{
                  setGender(text)
                  clearErrors()
                }}
                style={{ marginBottom: 10, marginTop: 10 }}
                error={error?.gender ?? ""}
                />
      <Text style={styles.subheading}>Phone No</Text>
      <InputField
                placeholder="09123456762"
                value={phone}
                onChangeText={(text) =>{
                  setPhone(text)
                  clearErrors()
                }}
                style={{ marginBottom: 10, marginTop: 10 }}
                error={error?.phone ?? ""}
                />


      <Text style={styles.subheading}>Email</Text>
      <InputField
                editable={false}
                placeholder="johndoe@abc.vcom"
                value={email}
                onChangeText={(text) =>{
                  setEmail(text)
                  clearErrors()
                }}
                style={{ marginBottom: 10, marginTop: 10 }}
                error={error?.email ?? ""}
                />
      <Text style={styles.subheading} >Password</Text>
      <InputField
                editable={false}
                placeholder="******"
                value={password}
                onChangeText={(text)=>{
                  // setPassword(text)
                  clearErrors()
                }}
                style={{ marginBottom: 10, marginTop: 10 }}
                isPasswordField={true}
                error={error?.password ?? ""}
            />

      <Text style={styles.subheading}>Address</Text>
      <InputField
                placeholder="Abc street, post code"
                value={address}
                onChangeText={(text) =>{
                  setAddress(text)
                  clearErrors()
                }}
                style={{ marginBottom: 10, marginTop: 10 }}
                error={error?.address ?? ""}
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
        backgroundColor : 'white'
    },
    subheading:{
      marginHorizontal: 10,
      fontSize: 16,
      color: Theme.black,
      fontFamily: AppFonts.poppinsRegular
    }
})

export default PatientInfoForm
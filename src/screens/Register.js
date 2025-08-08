/* eslint-disable react-native/no-inline-styles */
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { useNavigation } from '@react-navigation/native';
import Heading from '../components/Heading';
import SubHeading from '../components/SubHeading';
import { getUserData, registerUser } from '../Apis/Apis';
import { AppFonts, Theme } from '../constants/Utils';

const Register = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confPassword, setConfPassword] = useState('');
  const [error, setErrors] = useState({
    email: '',
    password: '',
  });

  const setPassError = (text = '')=>{
    setErrors({...error, password: text});
  };

  const setEmailError = (text = '')=>{
    setErrors({...error, email: text});
  };

  const clearErrors = () =>{
    setErrors({
      email: '',
      password: '',
    })
  };

  const handleOnPress = () =>{
    if(email === ""){
      setEmailError("Email is required")
    }else if(!email.includes("@") || !email.includes(".")){
      setEmailError("Enter a valid email")
    }else if(password.length < 8){
      setPassError("Length of password should be atleast 8 characters!")
    }else if(password !== confPassword){
      setPassError("Passwords did'nt match")
    }else{
    registerUser("/api/users/registerUser", {
      email: email,
      password: password
    }).then(resp =>{
      if(resp?.data?.status == '200'){
        navigation.navigate('CodeConfirmations', {email});
      }
    }).catch(error => {
      Alert.alert("Message", error)
    })
     }
  };

  return (
    <SafeAreaView style={styles.container} >
    <ScrollView>

      <Heading title='Registration' />
      <SubHeading text="Let's get started to our easy to access NHS appointment app!" />
      <Text style={styles.subheading}>Email</Text>
      <InputField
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
                placeholder="******"
                value={password}
                onChangeText={(text)=>{
                  setPassword(text)
                  clearErrors()
                }}
                style={{ marginBottom: 10, marginTop: 10 }}
                isPasswordField={true}
                error={error?.password ?? ""}
            />
      <Text style={styles.subheading} >Confirm Password</Text>
      <InputField
                placeholder="******"
                value={confPassword}
                onChangeText={(text) =>{
                  setConfPassword(text)
                  setErrors()
                }}
                style={{ marginBottom: 10, marginTop: 10 }}
                isPasswordField={true}
                error={error?.password ?? ""}
            />
  <CustomButton title="Submit" onPress={handleOnPress} />
    </ScrollView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
    container:{
      flex: 1,
      backgroundColor: 'white',
    },
    heading: {
      marginTop: 10,
      marginHorizontal: 10,
      fontSize: 24,
      color: 'black',
      fontWeight:'800',
      marginBottom: 20,
      fontFamily: AppFonts.poppinsBold
    },
    subheading:{
      marginHorizontal: 10,
      fontSize: 16,
      color: Theme.black,
      fontFamily: AppFonts.poppinsRegular
    },
  });

export default Register;

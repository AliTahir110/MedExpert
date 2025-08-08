/* eslint-disable react-native/no-inline-styles */
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import React, { useState } from 'react';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { useNavigation } from '@react-navigation/native';
import Heading from '../components/Heading';
import SubHeading from '../components/SubHeading';
import { AppFonts, Theme } from '../constants/Utils';
import { loginUser } from '../Apis/Apis';

const Login = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    }else{
    loginUser("/api/users/verifyUser",{
      email: email,
      pass: password
    }).then(res =>{
      if(res.data.isUserVerified){
        navigation.navigate('PatientInfoForm', {email, password });
      }
    })
  }
  };

  return (
    <SafeAreaView style={styles.container} >
    <ScrollView>

      <Heading title='Welcome Back!' />
      <SubHeading text="Start by logging into the MedXpert. - It's super convenient!" />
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
  <CustomButton title="Login" onPress={handleOnPress} />
    </ScrollView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
    container:{
      flex: 1,
      backgroundColor: Theme.white,
    },
    subheading:{
      marginHorizontal: 10,
      fontSize: 16,
      color: Theme.black,
      fontFamily: AppFonts.poppinsRegular
    },
  });

export default Login;

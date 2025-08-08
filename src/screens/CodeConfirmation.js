import { View, Text, SafeAreaView, StyleSheet, Platform, ScrollView } from 'react-native'
import React, { useState } from 'react'
import Heading from '../components/Heading'
import {
    CodeField,
    Cursor,
    useBlurOnFulfill,
    useClearByFocusCell,
  } from 'react-native-confirmation-code-field';
import CustomButton from '../components/CustomButton';
import { AppFonts, Theme } from '../constants/Utils';
import SubHeading from '../components/SubHeading';

const CELL_COUNT = 4;
const CodeConfirmation = ({navigation, route}) => {
     const {email = ""} = route?.params
    const [value, setValue] = useState('');
    const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
      value,
      setValue,
    });

    const handleOnPress = () =>{
        if(value === '1111'){
            navigation.navigate("Login")
        }
    }

  return (
  <SafeAreaView style={styles.container}>
    <ScrollView>

    <Heading title={"Confirmation code"}/>
    <SubHeading text={"We have sent you a confirmation code to you on "+email} />
    <View style={{width: '100%', marginBottom: 20, alignItems: 'center', justifyContent: 'center'}} >

    <CodeField
        ref={ref}
        {...props}
        // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
        value={value}
        onChangeText={setValue}
        cellCount={CELL_COUNT}
        rootStyle={styles.codeFieldRoot}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete={Platform.select({ android: 'sms-otp', default: 'one-time-code' })}
        testID="my-code-input"
        renderCell={({index, symbol, isFocused}) => (
          <Text
          key={index}
          style={[styles.cell, isFocused && styles.focusCell]}
          onLayout={getCellOnLayoutHandler(index)}>
            {symbol || (isFocused ? <Cursor/> : null)}
          </Text>
        )}
        />
    </View>
    <CustomButton
    style={{width: "40%", marginTop: 10}}
    title="Continue" onPress={handleOnPress} />
    </ScrollView>
  </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: Theme.white
    },
    subhead:{
        color: Theme.black,
        fontSize: 16,
        fontWeight:'400',
        alignSelf: 'center',
        textAlign: 'center',
        marginHorizontal: 10
    },
    root: {flex: 1, padding: 20},
    title: {textAlign: 'center', fontSize: 30},
    codeFieldRoot: {marginTop: 20},
    cell: {
        width: 60,
        height: 60,
        lineHeight: 50,
        fontSize: 30,
        borderWidth: 2,
        borderColor: Theme.borderColor,
        textAlign: 'center',
        marginLeft: 5,
        marginRight: 5,
        fontFamily: AppFonts.poppinsSemiBold
    },
    focusCell: {
        borderColor: Theme.grey,
    },
})

export default CodeConfirmation
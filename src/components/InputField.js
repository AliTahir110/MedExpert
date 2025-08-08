import React from 'react';
import { TextInput, StyleSheet, Text, View } from 'react-native';
import { AppFonts, Theme } from '../constants/Utils';

const InputField = ({
    placeholder,
    secureTextEntry,
    value,
    onChangeText,
    style,
    isPasswordField = false,
    editable=true,
    error ="",
    keyboardType='default'
}) => {
    return (
        <View style={styles.container}>
            <TextInput
                style={[styles.input, {backgroundColor: !editable ? '#d3d3d3' : Theme.white,}, style]}
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                placeholderTextColor="#888"
                secureTextEntry={isPasswordField}
                keyboardType={keyboardType}
                editable={editable}
            />
            {error ? <Text style={styles.errorText}>*{error}</Text> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 10, // Space between input fields
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        fontSize: 16,
        marginHorizontal: 10,
        fontFamily: AppFonts.poppinsRegular,

    },
    errorText: {
        color: Theme.red,
        fontSize: 12,
        marginHorizontal: 10,
        marginBottom: 10,
        fontFamily: AppFonts.poppinsLight
    },
});

export default InputField;

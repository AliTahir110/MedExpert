import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { AppFonts, Theme } from '../constants/Utils';

const CustomButton = ({ title, onPress, style={} }) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    backgroundColor: Theme.primaryColor,
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: Theme.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2.62,
    marginHorizontal: 10,
    width: '94%'
  },
  buttonText: {
    color: Theme.white, // White text color
    fontSize: 18, // Font size
    fontFamily: AppFonts.poppinsSemiBold
  },
});

export default CustomButton;

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { AppFonts, Theme } from '../constants/Utils';

const Heading = ({ title="Add Heading" , _styles={}}) => {
  return <Text style={[styles.heading,_styles]}>{title}</Text>;
};

const styles = StyleSheet.create({
  heading: {
    fontSize: 28,
    marginVertical: 5,
    marginHorizontal: 10,
    textAlign: 'center',
    fontFamily: AppFonts.poppinsBold,
    color:Theme.black
  },
});

export default Heading;

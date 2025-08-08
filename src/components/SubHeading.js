import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { AppFonts, Theme } from '../constants/Utils';

const SubHeading = ({ text="Add sub heading" , _styles={}}) => {
  return <Text style={[styles.subheading,_styles]}>{text}</Text>;
};

const styles = StyleSheet.create({
  subheading: {
    fontSize: 16,
    color: Theme.grey,
    marginVertical: 8,
    marginHorizontal: 10,
    textAlign: 'center',
    fontFamily: AppFonts.poppinsMedium
  },
});

export default SubHeading;
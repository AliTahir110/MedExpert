import { View, Text, StyleSheet } from 'react-native'
import { AppFonts, Theme } from './Utils'

export const BasicStyles = StyleSheet.create({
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
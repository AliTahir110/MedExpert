import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

const BookAppointment = () => {
    const navigation = useNavigation()

  return (
    <SafeAreaView style={styles.container}>
      <Text onPress={()=>{
        navigation.goBack()
      }} >Back</Text>
      <WebView
        source={{ uri: 'https://www.nhs.uk/nhs-services/gps/gp-appointments-and-bookings/' }}
        style={styles.webview}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});

export default BookAppointment;

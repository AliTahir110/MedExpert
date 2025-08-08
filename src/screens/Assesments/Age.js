import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { BasicStyles } from '../../constants/Styles'
import InputField from '../../components/InputField'

const Age = (props) => {
    const {healthSeverityAssessment, setHealthSeverityAssessment} = props
    const [age, setAge] = useState('')
  return (
    <ScrollView>
      <Text style={BasicStyles.subheading}>Patients Age</Text>
        <InputField
            keyboardType='number-pad'
            placeholder="e.g: 30"
            value={age}
            onChangeText={(text) =>{
            setAge(text)
            setHealthSeverityAssessment({...healthSeverityAssessment, age: text});

            }}
            style={{ marginBottom: 10, marginTop: 10 }}
            // error={error?.allergies ?? ""}
            />
    </ScrollView>
  )
}

export default Age
import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { blue, green } from 'react-native-reanimated/lib/typescript/Colors'

export default function Cal() {
    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setArea] = useState(0)
    const [circle, setcircle] = useState(0)

  function CalArea(){

        var result1 = side * side 
      setcircle(result1)
      var result = side * side * 3.14
      setArea(result)
  }

  return (
    <SafeAreaView style={{flex: 1,gap: 10, justifyContent: 'center',alignItems: 'center', backgroundColor: 'lightblue'}}>
      <View style={{ justifyContent: 'center',alignItems: 'center',gap: 15,backgroundColor: 'lightgrey', padding: 20,borderRadius:15}}>
        <View style={{backgroundColor: 'lightpink', borderRadius: 15,alignItems: 'center',padding: 10}}>
        <Text style={{fontSize: 25}}>คำนวณพื้นที่วงกลม</Text>
        <Text style={{fontSize: 15}}>ค่ายกกำลังสอง : {side} </Text>
        <Text style={{fontSize: 15}}>รัศมีของพื้นที่วงกลม : {circle}</Text>
        <Text style={{fontSize: 15}}>พื้นที่วงกลม : {area}</Text>
      </View>
      <View style={{gap:18}}>
        <TextInput 
          style={{borderWidth: 3,width: 300,backgroundColor: 'white'}}
          value={side.toString()}
          onChangeText={(side) => setSide(Number(side))}
      />
      <Button title='คำนวณ' onPress={() => CalArea()}/>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
      </View>
      </View>
      
    </SafeAreaView>
  )
}
import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {
    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setArea] = useState(0)

  function CalArea(){
      var result = side * side
      setArea(result)
  }

  return (
    <SafeAreaView style={{flex: 1, justifyContent: 'center',alignItems: 'center',backgroundColor: '#F8F8FF'}}>
      
      <View style={{gap: 15, justifyContent: 'center',alignItems: 'center',backgroundColor: '#ADFF2F',padding: 30,borderRadius: 15}}>
        
        <View style={{gap:5,backgroundColor: '#7CFC00',padding: 10,borderRadius: 15}}>
          <Text style={{fontSize:24}}>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
        <Text>ขนาดของด้าน : {side}          พื้นท่สี่เหลี่ยมจัตุรัส : {area}</Text>
        </View>
        <View style={{gap: 15}}>
         <View style={{gap:18,borderRadius:15,padding:10,backgroundColor: 'salmon'}}>
          <TextInput 
          style={{borderWidth: 3,width: 300,backgroundColor: 'white'}}
          placeholder='กรอกขนาดของด้าน'
          value={side.toString()}
          onChangeText={(e) => setSide(Number(e))}
      />
      <Button color={"salmon"} title='คำนวณ' onPress={() => CalArea()}/>
      <Button color={"salmon"} title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
        </View> 
      
        </View>
         
      </View>
     
    </SafeAreaView>
  )
}
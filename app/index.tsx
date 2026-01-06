import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

export default function App() {
    const router = useRouter()
  return (
    
    <View style={{flex: 1,justifyContent: 'center',alignItems: 'center',backgroundColor: '#F8F8FF'}}>
      <View style={{backgroundColor: '#ADFF2F',padding: 50,borderRadius:20}}>
      <Text style = {{fontSize: 25, fontWeight: 'bold', marginBottom: 20, marginLeft: 40}}>หน้าหลัก</Text>
        <View style = {{gap: 10,backgroundColor: '#FFA07A',padding: 10,borderRadius: 10}}>
          <Button color={"salmon"} title='หน้าคำนวณสี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/Cal")}/>
          <Button color={"salmon"} title='หน้าคำนวณพื้นที่วงกลม' onPress={() => router.navigate("/Calcirclearea")}/>
        </View>
      </View>
    </View>
  )
}
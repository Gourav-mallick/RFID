import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { openDB } from './src/storage/db'

export default function checkDbConnect() {
  useEffect(()=>{
       openDB();
  },[])
  return (
    <View>
      <Text>checkDbConnect</Text>
    </View>
  )
}

const styles = StyleSheet.create({})
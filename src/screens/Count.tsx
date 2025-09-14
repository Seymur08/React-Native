import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Count = () => {
    const insets = useSafeAreaInsets();
    const [count, setCount] = useState(0);


    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',

        }}>
            <Text style={{ fontSize: 30, color: "blue" }}>Count : {count}</Text>
            <TouchableOpacity onPress={() => {
                setCount(prev => prev + 1)
            }}

                style={{
                    width: "auto", height: 50, backgroundColor: "red", paddingHorizontal: 70, paddingVertical: 12,
                    borderRadius: 10, marginTop: 10
                }}>
                <Text style={{ fontSize: 18, color: "white" }} >increment </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
                setCount(prev => prev - 1)
            }} style={{
                width: 'auto', height: 50, backgroundColor: "blue", paddingHorizontal: 70, paddingVertical: 12,
                borderRadius: 10, marginTop: 10
            }}>
                <Text style={{ fontSize: 18, color: "white" }} >decrement</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Count

const styles = StyleSheet.create({})

// rnfes
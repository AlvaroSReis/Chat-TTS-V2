import React, { Component, useState } from 'react'
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    Image,
    Button,
    Alert
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNavigation } from '@react-navigation/native';
import userhandler from '../services/userhandler.js';

export default function Friendlist() {

    const [username, setUsername] = useState('');
    const [friends, setFriends] = useState([]);

    React.useEffect(() => {
        //setUsername(AsyncStorage.getItem("USERNAME")),
        //setFriends()
    })

    //getFriends(userhandler.get('/friends/' + username))

    React.useEffect(() => {
        //username? '' : getUsername()

        // nothing


    })

    const getEmail = async () => {
        try {
            return await AsyncStorage.getItem('EMAIL')
        } catch (e) {
            // read error
        }

        console.log('Done.')

    }

    async function getUsername() {
        const resposta = await userhandler.get('/username/' + getEmail())
            (resposta.data[0].username != '') ? () => (
                Alert.alert("Usuário não definido, por favor defina seu nome de usuário"),
                navigation.navigate("Profile"))
            : () => (
                console.log(resposta.data[0].username),
                AsyncStorage.setItem('USERNAME', username)
            )
    }
    return (
        <View>
            <Text>
                
            </Text>
        </View>
    )
}
import React, { Component, useState } from 'react'
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    StatusBar,
    Image,
    Button,
    Alert
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNavigation } from '@react-navigation/native';
import userhandler from '../services/userhandler.js';

export default function Profile() {

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState();
    const [name, setName] = useState();


    React.useEffect(() => {
        getUserData()
    }) 

    async function getUserData() {
        try{
        Promise.all(
            setEmail(await AsyncStorage.getItem('EMAIL')),
            setName(await AsyncStorage.getItem('NAME')),
            setUsername(await AsyncStorage.getItem('USERNAME'))
        ).then(showUserInfo())
        }catch(e){
            console.log(e)
        }
    }


    function showUserInfo() {

        return (
            <View style={styles.userInfo}>
                <Text>Bem vindo {username}</Text>
                <Text>{name}</Text>
                <Text>{email}</Text>
            </View>
        )
    }


    return (
        <View style={styles.container}>
            {showUserInfo()}
            <TouchableOpacity style={styles.btnLogin}
            //onPress={ () => AsyncStorage.clear()}
            >
                <Text style={styles.loginText}>
                    Mudar nome de Usuario
                </Text>
            </TouchableOpacity>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold'
    },
    separator: {
        marginVertical: 30,
        height: 1,
        width: '80%'
    },
    label: {
        fontSize: 24
    },
    input: {
        width: '90%',
        height: 50,
        borderWidth: 1,
        borderRadius: 10,
        borderColor: '#1010a0',
        fontSize: 17,
        marginTop: 10,
        marginBottom: 30,
        padding: 10,
        paddingLeft: 25,
        paddingRight: 25,
        bottom: 0
    },
    btn: {
        width: '80%',
        backgroundColor: '#204cfa',
        height: 45,
        marginBottom: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25
    },
    btnTxt: {
        color: '#ffffff',
        fontSize: 20
    },
    userInfo: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    profilePic: {
        width: 70,
        height: 70
    },
    btnLogin: {
        width: '80%',
        backgroundColor: '#204cfa',
        height: 80,
        marginBottom: 30,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2
        },
        shadowOpacity: 0.25
      },
      loginText: {
        fontStyle: 'normal',
        fontWeight: 'normal',
        fontSize: 15.75,
        lineHeight: 24,
        display: 'flex',
        alignItems: 'center',
        textAlign: 'center',
        letterSpacing: 10, // usar styles components
        color: '#fff'
      }
});

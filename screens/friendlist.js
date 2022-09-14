import React, { Component, useState, useEffect } from 'react'
import {
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Container,
    StatusBar,
    ScrollView,
    Image,
    Button,
    Alert,
    SafeAreaView
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNavigation } from '@react-navigation/native';


import styles from '../styles/styles.js';


//import app from '@react-native-firebase/app';
import firestore from '@react-native-firebase/firestore';


import { FlatList } from 'react-native-gesture-handler';

export default function Friendlist() {

    const [friendlist, setFriendlist] = useState([]);
    const navigation = useNavigation()


    async function getFriends() {
        try {
            await firestore()
                .collection('users').doc(await AsyncStorage.getItem('EMAIL')).collection('friends')
                .get()
                .then(
                    (querySnapshot) => {
                        let d = []
                        querySnapshot.forEach((doc) => {
                            //console.log(doc.id, '=>', doc.data())
                            const friend = {
                                id: doc.id,
                                name: doc.data().name,
                                email: doc.data().email
                            };
                            d.push(friend);
                        });
                        setFriendlist(d)
                        //console.log(friendlist[0])
                    }
                )
        } catch (e) {
            //error
        }
    }

    useEffect(() => {
        try {
        getFriends()
        }
        catch{
            //err
        }
    })

    return (
        <>
            <SafeAreaView styles={styles.container}>
                <FlatList
                    data={friendlist}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) =>
                        <TouchableOpacity style={styles.friendBtn} onPress={() => navigation.navigate('Chat')} activeOpacity={.02} underlayColor='#00ff00'>
                            <Text style={styles.friendbtnTxt}>{item.name}</Text>
                            <Text style={styles.friendbtnTxt}>{item.email}</Text>
                        </TouchableOpacity>} />
            </SafeAreaView>

        </>
    )
}

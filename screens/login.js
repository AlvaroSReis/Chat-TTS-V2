import React, { Component, useEffect, useLayoutEffect, useState } from 'react'
import {
  Text,
  View,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import * as Google from 'expo-auth-session/providers/google';

import AsyncStorage from '@react-native-async-storage/async-storage';


import auth from '@react-native-firebase/auth';
import { useNavigation } from '@react-navigation/native';

import styles from '../styles/styles.js'

export default function Login(Component) {

  const navigation = useNavigation();
  const [accessToken, setAccessToken] = useState();
  const [idToken, setIdToken] = useState()
  const [userInfo, setUserInfo] = useState();
  const [message, setMessage] = useState();
  const [authStatus, setAuthStatus] = useState(false);

  useLayoutEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      setAccessToken("");
      setIdToken("");
    })
  })


  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: "525544504469-7c7oovtievi6a5d9pksb9p6o4j82t2g8.apps.googleusercontent.com",
    expoClientId: "525544504469-uf64b8vmcmqp2flblq5hela7sjnjd1bg.apps.googleusercontent.com",
    webClientId: "525544504469-uf64b8vmcmqp2flblq5hela7sjnjd1bg.apps.googleusercontent.com",
    scopes:["profile", "email"]
  });

  useEffect(() => {
    if (response) {
      setMessage(JSON.stringify(response));
      if (response?.type === "success") {
        setAccessToken(response.authentication.accessToken);
        setIdToken(response.params.id_token)
      }
    }
    
  }, [response]);

  //useEffect(() => {
  //  if (accessToken){
  //    getUserData()
  //  }
  //})

  useEffect(() => {
    if (authStatus === true) {
      navigation.navigate('Home')
    }

   }
  )


  async function getUserData() {
    let userInfoResponse = await fetch("https://www.googleapis.com/userinfo/v2/me", {
      headers: { Authorization: `Bearer ${accessToken}` }
    })
    userInfoResponse.json().then(data => {
      setUserInfo(data),
      googleAuth(),
      saveUserData()
      navigation.navigate('Home')
    });
  }

  async function googleAuth() {
    // Create a Google credential with the token
    const googleCredential = auth.GoogleAuthProvider.credential(idToken);
  
    // Sign-in the user with the credential
    return auth().signInWithCredential(googleCredential);
  }

  async function saveUserData() {
    try {
        AsyncStorage.setItem('NAME', userInfo.name),
        AsyncStorage.setItem('EMAIL', userInfo.email)
    } catch {
      //error
    }
  }

 
  return (
    <View style={styles.container}>
      <Text style={styles.label} > Acessar o Aplicativo</Text>
      <TouchableOpacity style={styles.btnLogin}
       // onPress={() => { promptAsync({ showInRecents: true }) }}
       onPress={accessToken ? getUserData
          : () => { promptAsync();}}
      ><Text style={styles.loginText}>{accessToken ? "Prosseguir" : "Logar"}</Text></TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  )

}

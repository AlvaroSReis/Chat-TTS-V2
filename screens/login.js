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
  Alert,
  LogBox 
} from 'react-native';
import * as Google from 'expo-auth-session/providers/google';

import AsyncStorage from '@react-native-async-storage/async-storage';


import auth from '@react-native-firebase/auth';
import { useNavigation } from '@react-navigation/native';
import userhandler from '../services/userhandler.js';

LogBox.ignoreLogs(["EventEmitter.removeListener"]);

export default function Login(Component) {

  const [username, setUsername] = useState('');
  var dados_recebidos;
  var dados_mapeados;
  var value;
  var resp;
  var temp;

  const navigation = useNavigation();
  const [accessToken, setAccessToken] = useState();
  const [idToken, setIdToken] = useState()
  const [userInfo, setUserInfo] = useState();
  const [message, setMessage] = useState();
  const [authStatus, setAuthStatus] = useState(false);



  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: "525544504469-7c7oovtievi6a5d9pksb9p6o4j82t2g8.apps.googleusercontent.com",
    expoClientId: "525544504469-uf64b8vmcmqp2flblq5hela7sjnjd1bg.apps.googleusercontent.com",
    webClientId: "525544504469-uf64b8vmcmqp2flblq5hela7sjnjd1bg.apps.googleusercontent.com",
    scopes:["profile", "email"]
  });

  React.useEffect(() => {
    if (response) {
      setMessage(JSON.stringify(response));
      if (response?.type === "success") {
        setAccessToken(response.authentication.accessToken);
        setIdToken(response.params.id_token)
      }
    }
    
  }, [response]);



  React.useEffect(() => {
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
    height: 45,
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
    letterSpacing: 20, // usar styles components
    color: '#fff'
  }
});
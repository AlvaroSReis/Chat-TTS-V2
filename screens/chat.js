import React, { useRef, Component, useState, useEffect, useMemo } from 'react'
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';
import { useNavigartion } from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {chatService as socket} from '../services/chatService.js';

export default function Chat (component) {
  const [value, setValue] = useState('');
  const [messages, setMessages] = useState([]);
  const [num, setNum] = useState(0);
  const [username, setUsername] = useState();

  
  const getUsername = async () => {
    try {
      var value = await AsyncStorage.getItem('USERNAME')
      if(value !== null) {
        setUsername(value)
        // value previously stored
      }
    } catch(e) {
      setUsername('temp')
    }
  }

  useEffect(() => {
    getUsername()
    if (socket) {
      socket.on('message', (data, name) => {
        let temp = messages;
        temp.push({ msg: data, name: name })
        setMessages([...temp])

      })
    }


  }, [socket])

  useEffect(() => {
    //console.log('messages')
    //console.log(messages)
  }, [messages])


  function handleSend() {
    try {
      getUsername()
      socket.emit('message', value, username)
      setValue('');
    } catch(e){
      console.log('fail')
      //failed
    }
  }

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.container}>
        <ScrollView ref={ref => scrollView = ref}
          onContentSizeChange={() => scrollView.scrollToEnd({ animated: true })}>
          {messages?.map((msg, index) => <Text style={{ padding: 10, fontSize: 24, backgroundColor: index % 2 ? '#ddd' : '#fff' }} key={index} >{msg.name}: {msg.msg}</Text>)}
        </ScrollView>
        <View style={styles.bottomView}>
          <TextInput
            style={styles.txtInput}
            placeholder='Digite algo...'
            onChangeText={text => setValue(text)}
            value={value}

          />
          <TouchableOpacity
            onPress={() => handleSend()}
            style={styles.btn}
          >
            <Text style={styles.btnTxt}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative'
  },

  bottomView: {
    flexDirection: 'row',
    padding: 5,
    marginBottom: 20
  },

  txtInput: {
    flex: 3,
    height: 40,
    borderColor: 'gray',
    borderWidth: 0.5,
    padding: 10,
    borderRadius: 10
  },

  btn: {
    flex: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#204cfa'
  },

  btnTxt: {
    color: '#fff'
  },

  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center'
  }
})

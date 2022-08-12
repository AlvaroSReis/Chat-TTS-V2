import { StatusBar } from 'expo-status-bar';
import * as Crypto from 'expo-crypto';
import React, { Component} from 'react';
import 'react-native-screens';
import 'react-native-gesture-handler'
import 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage';


//navigation
import Navigation from './navigation/navigator.js'

export default function Apps() {
  return (
    <Navigation/>
  )
  
}


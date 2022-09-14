import * as React from 'react';
import {useEffect } from 'react';
import {View} from 'react-native';
//handlers
import { useNavigation } from '@react-navigation/native';

import styles from '../styles/styles.js'




export default function Sair() {

  const navigation = useNavigation();

  useEffect(() => navigation.navigate('Login'))

  return (
    <View style={styles.container}>
    </View>
  );
}

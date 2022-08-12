import { Component } from 'react'

import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';

import Login from '../screens/login.js'
import Chat from '../screens/chat.js'
import Profile from '../screens/profile.js'
import Friendlist from '../screens/friendlist.js'
import Sair from '../screens/sair.js'

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const ChatStack = createStackNavigator();

export default function Navigation(){
  return(
    <NavigationContainer>
      <MainNavigator/>
    </NavigationContainer>
  )
}


function MainNavigator({Component}) {
    return (
        <Stack.Navigator >
          <Stack.Screen 
          name="Login"  
          component={Login} 
          options={{headerShown: false}}
          />
          <Stack.Screen 
          name="Home" 
          component={Home}
          options={{headerShown: false}}
          />
        </Stack.Navigator>
    )
}

function Home({Component}) {
    return (
        <Drawer.Navigator>
          <Drawer.Screen
          name = "Lista de amigos"
          component = {Friendlist}
          //opition={{headerShown: false}}
          />
          <Drawer.Screen
          name = "Perfil"
          component = {Profile}
          //opition={{headerShown: false}}
          />
          <Drawer.Screen 
          name ="Chat" 
          component={Chat}
          //options={{headerShown: false}}
          />
          <Drawer.Screen 
          name ="Sair" 
          component={Sair}
          //options={{headerShown: false}}
          />
        </Drawer.Navigator>
    )
  }

  function ChatStackFunction({Component}) {
    return (
        <ChatStack.Navigator>
          <ChatStack.Screen 
          name ="Chat" 
          component={Chat}
          //options={{headerShown: false}}
          />
        </ChatStack.Navigator>
    )
  }
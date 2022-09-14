import {StyleSheet} from 'react-native'

const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    },
    friendlistContainer:{
      flex: 1,
      position: 'relative'
    },
    friendBtn: {
      width: '100%',
      backgroundColor: '#204cfa',
      height: 80,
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
    friendbtnTxt: {
      color: '#ffffff',
      fontSize: 20
    },
    friendtext:{
      padding: 10,
      fontSize: 24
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

  export default styles;
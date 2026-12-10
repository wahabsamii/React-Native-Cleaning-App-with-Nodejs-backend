import { View, Text, StyleSheet, TextInput, Image } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../context/auth';
import { useNavigation } from '@react-navigation/native';
import Icon2 from 'react-native-vector-icons/Fontisto';
const Header = () => {
  const [auth] = useAuth();
  
  return (
    <View style={styles.container}>
         <View style={styles.container2}>
      <View style={styles.user}>
        <View >
        <Image source={{ uri: auth?.user?.image }} style={styles.userImg} />

        </View>
        <View>  <Text style={styles.welcome}>Welcome</Text>
        <Text style={{color:'white', fontSize:18}}>{auth?.user?.name}</Text>
      </View>
      </View>
      <View>
        <Icon style={styles.inon} name="notifications-outline" />
      </View>
    </View>
    <View style={styles.completeSec}>
        <TextInput style={styles.search} placeholder='Search..' />
        <View style={styles.searchIcon}>
            <Icon2 name="search"/>
        </View>
    </View>
    </View>
   
  )
}
const styles = StyleSheet.create({
    container:{
        backgroundColor:'#2397d4',
        padding:20,
        borderBottomRightRadius:10,
        borderBottomLeftRadius:10,
        paddingTop:20,
    },
    container2:{
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center'
    },
    img:{
        width:50,
        height:50,
        backgroundColor:'white',
        borderRadius:100,
        marginTop:4
    },
    welcome:{
        color:'white',
        fontSize:22,
        fontWeight:'700'
    },
    user:{
        display:'flex',
        flexDirection:'row',
        gap:10
    },
    inon:{
        fontSize:22,
        color:'white'
    },
    search:{
        backgroundColor:'white',
        
        padding:10,
        borderRadius:10,
        
      width:'90%'
    },
    userImg:{ width: 60, height: 60 , borderRadius:100},
    searchIcon:{
      backgroundColor:'white',
      padding:10,
      borderRadius:10,
      height:40,
      width:40,
      display:'flex',
      justifyContent:'center',
      alignItems:'center'
    },
    completeSec:{
      display:'flex',
      flexDirection:'row',
      alignItems:'center',
      marginTop:20,
      gap:5
    }
})
export default Header
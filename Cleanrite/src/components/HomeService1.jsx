import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const HomeService1 = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
     <View style={styles.imageContainer}>
    <ImageBackground style={{borderRadius:20}} source={require('../assets/topHeader1.png')}>
      <View style={StyleSheet.main} >
      <Text style={styles.title}>
        WE'LL TAKE CARE
OF THE MESS
      </Text>
      <Text style={styles.centerTxt}>Enjoy the best cleaning services with top-quality care, professionalism, and a spotless finish every time!</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Booking')}>
        <Text style={{textAlign:'center'}}>Book Now</Text>
      </TouchableOpacity>
      </View>
    </ImageBackground>
    </View>
    </View>
  )
}
const styles = StyleSheet.create({
    container:{
        margin:20
    },
    main:{
        padding:20,
        backgroundColor:'black'
    },
    imageContainer: {
        borderRadius: 10, 
        overflow: 'hidden',
      },
      imageBackground: {
        flex: 1,
        resizeMode: 'cover', // Ensure the image covers the entire container
        justifyContent: 'center',
      },
    title:{
        fontSize:22,
        color:'white',
        fontWeight:'700',
        // margin:20,
        marginTop:30,
        marginLeft:20
    },
    btn:{
        backgroundColor:'white',
        width:100,
        margin:20,
        padding:10,
        borderRadius:10,
        marginBottom:30
    },
    centerTxt:{
        color:'white',
        // margin:20
        marginLeft:20,
        marginTop:15
    }
})
export default HomeService1
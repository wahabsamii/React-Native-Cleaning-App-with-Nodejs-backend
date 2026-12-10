import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { useAuth } from '../context/auth'
import Icon from 'react-native-vector-icons/FontAwesome'
import { useNavigation } from '@react-navigation/native'
const Profile = () => {
    const [auth, setAuth] = useAuth();
    const navigation = useNavigation();
    const isAdmin =  auth.user.isAdmin;

    const handleLogout = () => {
        setAuth({user: null, token: ''});
        navigation.reset({index:0, routes:[{name:'Login'}]})
    };

  return (
    <ScrollView style={{backgroundColor:'white'}}>
      <View style={styles.topSection}>
        <View style={styles.profileView}>
            <Image source={{uri:auth?.user?.image}} style={styles.userImg} />
            <View>
                <Text style={{color:'white', fontSize:18}}>Hello</Text>
                <Text style={{color:'white', fontSize:22, fontWeight:'600'}}>{auth?.user?.name}</Text>
             </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
            <Icon style={styles.icons} name="pencil" />
        </TouchableOpacity>
      </View>


      <View style={styles.items}>
        {
            isAdmin ? (<View>
                <TouchableOpacity style={[styles.bookcon, styles.active]} onPress={() => navigation.navigate('AllBookings')}>
                    <Icon style={[styles.BokIcon, styles.active]} name="codepen"></Icon>
                </TouchableOpacity>
                <Text style={styles.bokTxt}>All Bookings</Text>
            </View>) : (<View>
            <TouchableOpacity style={[styles.bookcon, styles.active]} onPress={() => navigation.navigate('MyBookings')}>
                <Icon style={[styles.BokIcon, styles.active]} name="codepen"></Icon>
            </TouchableOpacity>
            <Text style={styles.bokTxt}>My Bookings</Text>
        </View>)
        }
        <View>
            <TouchableOpacity style={styles.bookcon} onPress={() => navigation.navigate('Booking')}>
                <Icon style={styles.BokIcon} name="th-large"></Icon>
            </TouchableOpacity>
            <Text style={styles.bokTxt}>Book Service</Text>
        </View>
        <View>
            <TouchableOpacity style={styles.bookcon} onPress={handleLogout}>
                <Icon style={styles.BokIcon} name="arrow-right"></Icon>
            </TouchableOpacity>
            <Text style={styles.bokTxt}>Sign Out</Text>
        </View>
      </View>
      {isAdmin ? (
      <View style={styles.items2}>
        <View>
            <TouchableOpacity onPress={() => navigation.navigate('AddService')} style={[styles.bookcon, styles.active]}>
                <Icon style={[styles.BokIcon, styles.active]} name="sliders"></Icon>
            </TouchableOpacity>
            <Text style={styles.bokTxt}>Add Service</Text>
        </View>
        <View>
            <TouchableOpacity onPress={() => navigation.navigate('AddCetagory')} style={styles.bookcon}>
                <Icon style={styles.BokIcon} name="server"></Icon>
            </TouchableOpacity>
            <Text style={styles.bokTxt}>Add Category</Text>
        </View>
        
        
      </View>) : null}
        <View style={styles.hr}></View>
      <View>
        <TouchableOpacity style={styles.otherItems} onPress={() => navigation.navigate('Home')}>
            <Text>My Home</Text>
            <Icon style={{fontSize:18}} name="angle-right"></Icon>
        </TouchableOpacity>
        <TouchableOpacity style={styles.otherItems} onPress={() => navigation.navigate('ChangePassword')}>
            <Text>Change Password</Text>
            <Icon style={{fontSize:18}} name="angle-right"></Icon>
        </TouchableOpacity>
        <TouchableOpacity style={styles.otherItems} onPress={() => navigation.navigate('Support')}>
            <Text>Support</Text>
            <Icon style={{fontSize:18}} name="angle-right"></Icon>
        </TouchableOpacity>
      </View>

      <View style={styles.hr}></View>
      <View>
        {/* <TouchableOpacity style={styles.otherItems}>
            <Text>About Us</Text>
            <Icon style={{fontSize:18}} name="angle-right"></Icon>
        </TouchableOpacity> */}
        <TouchableOpacity style={styles.otherItems} onPress={() => navigation.navigate("FAQS")}>
            <Text>Faqs</Text>
            <Icon style={{fontSize:18}} name="angle-right"></Icon>
        </TouchableOpacity>
        <TouchableOpacity style={styles.otherItems} onPress={() => navigation.navigate('Location')}>
            <Text>Location</Text>
            <Icon style={{fontSize:18}} name="angle-right"></Icon>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}
const styles = StyleSheet.create({
    topSection:{
        backgroundColor:'#2596be',
        height:150,
        borderBottomLeftRadius:20,
        borderBottomRightRadius:20,
        padding:20,
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center'
    },
    userImg:{
        width:80,
        height:80,
        borderRadius:100
    },
    profileView:{
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        gap:15
    },
    icons:{
        color:'white',
        fontSize:28
    },
    items:{
        padding:20,
        marginTop:5,
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        // marginTop:50
    },
    items2:{
        padding:20,
        marginTop:5,
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-around',
        // marginTop:50
    },
    BokIcon:{
        fontSize:35
    },
    bookcon:{
        backgroundColor:'white',
        padding:20,
        borderRadius:10,
        alignItems:'center',
        justifyContent:'center',
        width:80,
        height:80,
        // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    // Shadow for Android
    elevation: 8, 
    },
    bokTxt:{
        textAlign:'center',
        marginTop:15
    },
    hr:{
        backgroundColor:"lightgray",
        height:5
    },
    otherItems:{
        padding:20,
        justifyContent:'space-between',
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        borderTopColor:'lightgray',
        borderTopWidth:2
    },
    active:{
        backgroundColor:'rgb(37, 150, 190)',
        color:'white'
    }
})
export default Profile
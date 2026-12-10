import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/auth'
import Icon from 'react-native-vector-icons/FontAwesome';
import Icon2 from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary } from 'react-native-image-picker';
import axios from 'axios';

const EditProfile = () => {
  const [auth, setAuth] = useAuth();
  const navigation = useNavigation();
  const [name, setUsername] = useState(auth?.user?.name);
  const [email, setEmail] = useState(auth?.user?.email)
  const [image, setImage] = useState(null)
  useEffect(() => {
    setImage(auth?.user?.image);
  }, [auth?.user?.image]);
  const pickImage = () => {
    const options = {mediaType:'photo', quantity:1};
    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorMessage) {
        console.log('Image picker error:', response.errorMessage);
      } else {
        setImage(response.assets[0].uri);
      }
    })
  }
  const userId = auth?.user?._id;
  // console.log(userId);
  const formData = new FormData();
  formData.append("name", name)
  formData.append("email", email)
  formData.append("userId", userId)
  formData.append('image', {
    uri: image,
    type: 'image/jpeg',
    name: 'service.jpg',
  });
  const handleUpdate = async () => {
    try {
      const response = await axios.post('https://cleanrite-backend.vercel.app/api/user/update', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      console.log(response.data.message);
       if (response.data.user) {
        setAuth({ ...auth, user: response.data.user });
      }

      navigation.goBack();
      
    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <>
    <View style={styles.topSec}>
      <View style={styles.topOptions}>
       <TouchableOpacity onPress={() => navigation.goBack()} >
       <Icon name="chevron-left" style={{color:'white'}}></Icon>
       </TouchableOpacity>
        <Text style={styles.editProfile}>Edit Profile</Text>
        <TouchableOpacity onPress={handleUpdate}>
        <Text style={styles.saveTxt}>Save</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.imgSec}>
        <Image source={{uri:image}} style={styles.profileImg}></Image>
        <Icon2 onPress={pickImage} name="camera" style={styles.cameraIcon}/>
      </View>
    </View>
    <View style={styles.mainn}>
      <View style={styles.inputBox}>
        <Text style={{color:'lightgray'}}>Username</Text>
        <TextInput style={styles.txtInput} onChangeText={(e) => setUsername(e)} value={name} />
      </View>
      <View style={styles.inputBox}>
        <Text style={{color:'lightgray'}}>Email</Text>
        <TextInput style={styles.txtInput} onChangeText={(e) => setEmail(e)} value={email} />
      </View>
    </View>
    </>
  )
}
const styles = StyleSheet.create({
  topSec:{
    backgroundColor:'#2596be',
    padding:20,
    paddingBottom:60
  },
  topOptions:{
    display:'flex',
    justifyContent:'space-between',
    flexDirection:'row',
    alignItems:'center',
    marginBottom:20
  },
  editProfile:{
    color:'white',
    fontSize:18
  },
  saveTxt:{
    color:'white',
    fontSize:16
  },
  imgSec:{
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    position:'relative',
    paddingTop:30
  },
  profileImg:{
    width:100,
    height:100,
    borderRadius:50
  },
  cameraIcon:{
    backgroundColor:'red',
    width:30,
    height:30,
    color:'white',
    fontSize:19,
    justifyContent:'center',
    textAlign:'center',
    paddingTop:5,
    borderRadius:20,
    position:'absolute',
    bottom:0,
    right:140
  },
  mainn:{
    backgroundColor:'white',
    height:'100%'
  },
  inputBox:{
    padding:20
  },
  txtInput:{
    // backgroundColor:'gray'
    borderBottomColor:'black',
    borderBottomWidth:1
  }
})
export default EditProfile
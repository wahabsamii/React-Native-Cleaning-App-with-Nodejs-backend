import { View, Text, ImageBackground, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome6'
import { useNavigation } from '@react-navigation/native';
const ServiceDetails = ({ route }) => {
  const { service } = route.params;
  const navigation = useNavigation();
  return (
    <ScrollView style={styles.container}>
      <ImageBackground 
        source={{ uri: service?.imageUrl }} 
        style={styles.image}
        imageStyle={styles.imageStyle} 
      >
        <View style={styles.overlay}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
         <Icon style={styles.backIcon} name="angle-left" />
         </TouchableOpacity>
        </View>
      </ImageBackground>

      <View style={styles.details}>
      <Text style={styles.title}>{service?.name}</Text>
        <Text style={styles.description}>{service?.description}</Text>
        {/* <Text style={styles.price}>Price: ${service?.price}</Text> */}
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity onPress={() => navigation.navigate('Booking')} style={styles.button}>
            <Text style={{color:'white'}}>Book Now</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
            <Text style={{color:'white'}}>View More</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageStyle: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    width: '100%',
    height: '100%',
    // justifyContent: 'center',
    // alignItems: 'center',
    // borderBottomLeftRadius: 20,
    // borderBottomRightRadius: 20,
    padding:20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    // textAlign: 'center',
  },
  details: {
    padding: 20,
    backgroundColor:'white',
    borderRadius:30,
    marginTop:-30
  },
  description: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
    lineHeight: 22, // Better text readability
  },
  price: {
    fontSize: 18,
    color: '#28a745',
    fontWeight: 'bold',
  },
  backIcon:{
    color:'white',
    fontSize:22,
    backgroundColor:'#239fdd',
    width:40,
    height:40,
    display:"flex",
    justifyContent:'center',
    alignItems:"center",
    padding:8,
    paddingHorizontal:12,
    borderRadius:10
  },
  buttons:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    padding:20,
    marginTop:250,
    position:'relative'
  },
  button:{
    backgroundColor:'#239fdd',
    paddingVertical:10,
    paddingHorizontal:20,
    borderRadius:10
  }
});

export default ServiceDetails;

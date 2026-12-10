import { View, Text, StyleSheet, FlatList, Image, ActivityIndicator, TouchableOpacity, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';

const AllServices = () => {
  const [allServices, setAllServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  const {width,height} = Dimensions.get('window');
  const fetchAllServices = async () => {
    try {
      const response = await axios.get('https://cleanrite-backend.vercel.app/api/cleaning-services/all');
      console.log("Full API Response:", response.data);

      if (!Array.isArray(response.data.services)) {
        console.error("API response is not an array:", response.data);
        return;
      }

      setAllServices(response.data.services);
    } catch (error) {
      console.error("Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllServices();
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recommended Services</Text>

      {allServices.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>No services available</Text>
      ) : (
        <FlatList horizontal showsHorizontalScrollIndicator={false}
          data={allServices}
          keyExtractor={(item, index) => item._id || index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => navigation.navigate('ServiceDetails', { service: item })}
            >
              <Image source={{ uri: item.imageUrl }} style={styles.image} />
              <Text style={styles.name}>{item.name}</Text>
              {/* <Text s/tyle={styles.category}>{item?.category?.name || "Unknown"}</Text> */}

              <Text style={styles.description}>{item.description}</Text>
              {/* <Text style={styles.price}>${item.price}</Text> */}
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    color: 'black',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 10,
    borderRadius: 8,
    width:310,
    elevation: 3,
    // alignItems: 'center',
    marginRight:20
  },
  image: {
    width: 280,
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom:5
  },
  description: {
    fontSize: 14,
    color: 'gray',
  },
  price: {
    fontSize: 16,
    color: '#2397d4',
    fontWeight: 'bold',
  },
  category: {
    fontSize: 14,
    color: 'white',
    // marginTop: 5,
    width:120,
    textAlign:'center',
    paddingVertical:2,
    paddingHorizontal:10,
    borderRadius:100,
    backgroundColor:'#2397d4'
  },
});

export default AllServices;

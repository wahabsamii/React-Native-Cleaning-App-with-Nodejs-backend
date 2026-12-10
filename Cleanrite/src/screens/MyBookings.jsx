import { View, Text, StyleSheet, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useAuth } from '../context/auth';
const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  console.log("setted",bookings)
  const [auth] = useAuth();
  const userId = auth?.user?._id;
  const fetchBookings = async () => {
    try {
      const bookedServices = await axios.post(`https://cleanrite-backend.vercel.app/api/cleaning-services/${userId}`);
      setBookings(bookedServices.data.bookings);
    } catch (error) {
      console.log(error)
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Your All Bookings</Text>
      <FlatList data={bookings} keyExtractor={(item) => item._id.toString()} renderItem={({item}) => 
        <View style={styles.card}>
          <Text style={styles.service}>{item.service}</Text>
          <Text style={styles.detail}>📅 {item.date}</Text>
          <Text style={styles.detail}>⏰ {item.time}</Text>
        </View>
    }
        />
    </View>
  )
}
const styles = StyleSheet.create({
  main: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F0F8FF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#0077B6',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  service: {
    fontSize: 18,
    fontWeight: '600',
    color: '#023E8A',
    marginBottom: 5,
  },
  detail: {
    fontSize: 16,
    color: '#555',
    marginTop: 2,
  },
});

export default MyBookings
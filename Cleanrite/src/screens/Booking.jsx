import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import DateTimePicker from '@react-native-community/datetimepicker';
import axios from 'axios';
import { Picker } from '@react-native-picker/picker';
import { useAuth } from '../context/auth';
import {WebView} from 'react-native-webview'
const Booking = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [allServices, setAllServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [auth] = useAuth();
  const userId = auth.user._id;
  
  useEffect(() => {
    fetchAllServices();
  }, []);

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

  const handleBooking = async() => {
    if (!selectedDate || !selectedService) {
      alert("Please select a date and a service.");
      return;
    }

    try {
      const response = await axios.post('https://cleanrite-backend.vercel.app/bookings', {service: selectedService,date: selectedDate,time: selectedTime.toLocaleTimeString(), userId});
      console.log(response.data.message);
      // setBooking(
      alert(response.data.message)
    } catch (error) {
      
    }
  };

  return (
    <WebView source={{uri: 'https://dustaway.bookingkoala.com/booknow'}} style={{flex:1}}>
      </WebView>
    // <View style={styles.container}>
    //   <Text style={styles.title}>Book a Cleaning Service</Text>

      
    //   {/* Calendar for Date Selection */}
    //   <Calendar 
    //     onDayPress={(day) => setSelectedDate(day.dateString)}
    //     markedDates={selectedDate ? { [selectedDate]: { selected: true, selectedColor: 'blue' } } : {}}
    //   />
      
    //   {/* Time Picker */}
    //   <TouchableOpacity style={styles.input} onPress={() => setShowTimePicker(true)}>
    //     <Text>{selectedTime.toLocaleTimeString()}</Text>
    //   </TouchableOpacity>
      
    //   {showTimePicker && (
    //     <DateTimePicker 
    //       mode="time"
    //       value={selectedTime}
    //       onChange={(event, time) => {
    //         setShowTimePicker(false);
    //         if (time) setSelectedTime(time);
    //       }}
    //     />
    //   )}

    //   {/* Service Picker */}
    //   {loading ? (
    //     <ActivityIndicator size="large" color="#00BCD4" />
    //   ) : (
    //     <Picker
    //       selectedValue={selectedService}
    //       onValueChange={(itemValue) => setSelectedService(itemValue)}
    //       style={styles.picker}
    //     >
    //       <Picker.Item label="Select a Service" value="" />
    //       {allServices.map((service) => (
    //         <Picker.Item key={service._id} label={service.name} value={service.name} />
    //       ))}
    //     </Picker>
    //   )}

    //   {/* Booking Button */}
    //   <TouchableOpacity style={styles.button} onPress={handleBooking}>
    //     <Text style={styles.buttonText}>Book Now</Text>
    //   </TouchableOpacity>
    // </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#E0F7FA',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#00796B',
  },
  input: {
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#FFF',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#B2EBF2',
    textAlign: 'center',
  },
  picker: {
    backgroundColor: '#FFF',
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#00BCD4',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Booking;

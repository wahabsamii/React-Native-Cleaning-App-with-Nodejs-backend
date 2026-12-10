import { View, Text } from 'react-native'
import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import Createcategory from '../screens/Admin/Createcategory';
import AddNewService from '../screens/Admin/AddNewService';
import Icon from 'react-native-vector-icons/Ionicons'
import Icons from 'react-native-vector-icons/FontAwesome'
import Location from '../screens/Location';
import Booking from '../screens/Booking';
import Profile from '../screens/Profile';
const Tab = createBottomTabNavigator()
const Bottomtabs = () => {
  return (
    <Tab.Navigator>
        <Tab.Screen options={{headerShown:false, tabBarIcon:({color, size}) => (<Icon name="home-outline" color={color} size={size}/>)}}  name="Home" component={Home}></Tab.Screen>
        <Tab.Screen options={{headerShown:false, tabBarIcon:({color, size}) => (<Icon name="location-outline" color={color} size={size}/>)}}  name="Location" component={Location}></Tab.Screen>
        <Tab.Screen options={{headerShown:false, tabBarIcon:({color, size}) => (<Icon name="bookmarks-outline" color={color} size={size}/>)}}  name="Booking" component={Booking}></Tab.Screen>
        <Tab.Screen options={{headerShown:false, tabBarIcon:({color, size}) => (<Icons name="user-o" color={color} size={size}/>)}}  name="Profile" component={Profile}></Tab.Screen>
    </Tab.Navigator>
  )
}

export default Bottomtabs
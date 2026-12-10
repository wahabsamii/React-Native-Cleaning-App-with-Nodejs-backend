import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Bottomtabs from './src/navigation/Bottomtabs';
import Login from './src/screens/Login';
import { AuthProvider, useAuth } from './src/context/auth';
import EditProfile from './src/screens/EditProfile';
import ServiceDetails from './src/screens/ServiceDetails';
import AddNewService from './src/screens/Admin/AddNewService';
import CreateCategory from './src/screens/Admin/Createcategory';
import MyBookings from './src/screens/MyBookings';
import Faqs from './src/screens/Faqs';
import SupportScreen from './src/screens/SupportScreen';
import ChangePasswordScreen from './src/screens/ChangePasswordScreen';
import AllBookings from './src/screens/AllBookings';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
   
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Home" component={Bottomtabs} />
          <Stack.Screen name="EditProfile" component={EditProfile} />
          <Stack.Screen name="ServiceDetails" component={ServiceDetails} />
          <Stack.Screen name="AddService" component={AddNewService} />
          <Stack.Screen name="AddCetagory" component={CreateCategory} />
          <Stack.Screen name="MyBookings" component={MyBookings} />
          <Stack.Screen name='FAQS' component={Faqs}/>
          <Stack.Screen name='Support' component={SupportScreen}/>
          <Stack.Screen name='ChangePassword' component={ChangePasswordScreen}/>
          <Stack.Screen name='AllBookings' component={AllBookings}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
};

export default App;

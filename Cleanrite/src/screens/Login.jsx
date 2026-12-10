import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../context/auth';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = () => {
  const [auth, setAuth] = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const navigation = useNavigation();

  const handleAuth = async () => {
    if (isLogin) {
      try {
       
  const response = await axios.post('https://cleanrite-backend.vercel.app/api/user/login', { email, password });
  // console.log('Login response:', response.data); // Log the full response data

        
        if (response.data.success) {
          const { user, token } = response.data;
          setAuth({ user, token });
          await AsyncStorage.setItem('auth', JSON.stringify({ user, token }));
          navigation.navigate('Home');
        } else {
          // alert("Invalid credentials");
          Alert.alert('Invalid Details');
        }
      } catch (error) {
        console.error("Login error:", error.message);
        Alert.alert("Something went wrong during login.");
      }
    } else {
      if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
      }

      try {
        const response = await axios.post('https://cleanrite-backend.vercel.app/api/user/register', {
          email,
          password,
          name
        });

        if (response.data.success) {
          const { user, token } = response.data;
          setAuth({ user, token });
          await AsyncStorage.setItem('auth', JSON.stringify({ user, token }));
          navigation.navigate('Home');
        } else {
          alert('Registration failed.');
        }
      } catch (error) {
        console.error("Signup error:", error.message);
        alert("Something went wrong during registration.");
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.toggleButton, isLogin && styles.activeButton]}
          onPress={() => setIsLogin(true)}
        >
          <Text style={[styles.toggleButtonText, isLogin && styles.activeButtonText]}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, !isLogin && styles.activeButton]}
          onPress={() => setIsLogin(false)}
        >
          <Text style={[styles.toggleButtonText, !isLogin && styles.activeButtonText]}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>{isLogin ? 'Login' : 'Sign Up'}</Text>

      {!isLogin && (
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {!isLogin && (
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />
      )}

      <TouchableOpacity style={styles.button} onPress={handleAuth}>
        <Text style={styles.buttonText}>{isLogin ? 'Login' : 'Sign Up'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E0F7FA',
    padding: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    width: '100%',
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#B2EBF2',
  },
  activeButton: {
    borderBottomColor: '#00BCD4',
  },
  toggleButtonText: {
    fontSize: 16,
    color: '#00796B',
  },
  activeButtonText: {
    fontWeight: 'bold',
    color: '#00BCD4',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#00796B',
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#B2EBF2',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
  },
  button: {
    width: '100%',
    height: 40,
    backgroundColor: '#00BCD4',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Login;

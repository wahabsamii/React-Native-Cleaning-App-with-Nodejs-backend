import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    token: "",
  });

  useEffect(() => {
    const loadAuthData = async () => {
      try {
        const data = await AsyncStorage.getItem("auth");
        if (data) {
          const parsedData = JSON.parse(data);
          setAuth({
            user: parsedData.user,
            token: parsedData.token,
          });

          // Set token in axios headers
          axios.defaults.headers.common["Authorization"] = `Bearer ${parsedData.token}`;
        }
      } catch (error) {
        console.error("Error loading auth data:", error);
      }
    };

    loadAuthData();
  }, []);

  return (
    <AuthContext.Provider value={[auth, setAuth]}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

export { useAuth, AuthProvider };

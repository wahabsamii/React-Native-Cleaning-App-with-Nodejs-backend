import axios from "axios";

const instance = axios.create({
 baseURL: "http://192.168.43.6:3002/api", // Replace with your backend URL
 withCredentials: true, // 🔹 Required for cookies
});

export default instance;

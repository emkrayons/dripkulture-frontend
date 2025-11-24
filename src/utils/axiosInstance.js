import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "${import.meta.env.VITE_API_URL}/api", // Change this to your backend base URL
  withCredentials: true, // Set to true if you're using cookies
});

export default axiosInstance;

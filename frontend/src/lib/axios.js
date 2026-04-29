import axios from 'axios';

const fallbackURL = "http://localhost:5000/api"; // Fallback URL for development

const axiosInstance = axios.create({
    baseURL: `${process.env.REACT_APP_BACKEND_URL|| fallbackURL}`,
    withCredentials: true,
  });
  
export default axiosInstance
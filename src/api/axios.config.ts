import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL;

// An Axios instance created
const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// An interceptor to include tokens or additional headers dynamically
api.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem("token");
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

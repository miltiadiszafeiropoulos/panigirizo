import axios from "axios";
import { AppConstants } from "../constants/AppConstants";

// Create axios instance with defaults
export const httpService = axios.create({
  baseURL: AppConstants.GetUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor (no token handling needed)
httpService.interceptors.request.use(
  (config) => {
    // You can still modify headers if needed in the future
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (just catch errors)
httpService.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // handle specific status codes if needed
      console.error("HTTP Error:", error.response.status, error.response.data);
    }
    return Promise.reject(error);
  }
);

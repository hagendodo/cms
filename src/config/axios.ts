import axios, { type InternalAxiosRequestConfig } from "axios";

// Create an Axios instance
const apiClient = axios.create({
  // Set your backend base URL
  baseURL: "http://localhost:8000/api", // Example for a Laravel backend

  // Set default headers
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },

  // Uncomment this if you are using cookies/sessions (like with Laravel Sanctum)
  // withCredentials: true,
});

/*
 * INTERCEPTOR (Optional but recommended)
 *
 * This allows you to attach the auth token to every request automatically.
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get the token from local storage (or wherever you store it)
    const token = localStorage.getItem("AUTH_TOKEN");

    if (token) {
      // If the token exists, add it to the Authorization header
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: InternalAxiosRequestConfig) => {
    // Do something with request error
    return Promise.reject(error);
  }
);

export default apiClient;

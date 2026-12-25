
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? "http://localhost:3000/api"
    : null);

if (!API_URL) {
  throw new Error("VITE_API_URL is not configured");
}

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized request or session expired.");
    }

    return Promise.reject(error);
  }
);

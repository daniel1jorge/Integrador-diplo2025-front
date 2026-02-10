
import axios from "axios";

import { getToken } from "../services/authService";

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use((config) => {
  const publicUrls = ["/auth/login", "/auth/register-user"];
  const isPublic = publicUrls.some(url => config.url?.includes(url));

  if (!isPublic) {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export default api;
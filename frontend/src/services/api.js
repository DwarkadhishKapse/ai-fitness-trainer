import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// attach jwt token to every request
api.interceptors.request.use(
  (config) => {
    const token = config.url?.startsWith("/auth/")
      ? null
      : localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const token = localStorage.getItem("token");
    const authorization = error.config?.headers?.get("Authorization");

    if (
      error.response?.status === 401 &&
      token &&
      authorization === `Bearer ${token}`
    ) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      localStorage.setItem("sessionExpired", "true");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default api;

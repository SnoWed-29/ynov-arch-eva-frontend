import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (user) {
    const parsedUser = JSON.parse(user);

    config.headers["x-user-id"] = parsedUser.id;
    config.headers["x-user-role"] = parsedUser.role;
  }

  return config;
});

export default API;
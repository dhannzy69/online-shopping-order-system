import axios from "axios";

const ADMIN_API = axios.create({
  baseURL: "http://localhost:8080/api/admin",
});

ADMIN_API.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getAdminStats = () => ADMIN_API.get("/stats");
export const getAllOrders = () => ADMIN_API.get("/orders");
export const getAllUsers = () => ADMIN_API.get("/users");
export const updateUserRole = (id, role) =>
  ADMIN_API.put(`/users/${id}/role?role=${role}`);

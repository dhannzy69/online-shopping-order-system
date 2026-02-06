import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

/* =========================
   JWT INTERCEPTOR
   ========================= */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* =========================
   PRODUCTS
   ========================= */
export const getProducts = () =>
  api.get("/products?page=0&size=50");

export const getProductById = (id) =>
  api.get(`/products/${id}`);

export const deleteProduct = (id) =>
  api.delete(`/products/${id}`);

/* =========================
   ORDERS
   ========================= */
export const createOrder = (orderData) =>
  api.post("/orders", orderData);

export const getMyOrders = () =>
  api.get("/orders/my");

/* =========================
   RAZORPAY (TEST MODE)
   ========================= */
export const createRazorpayOrder = (amount) =>
  api.post("/payments/create-order", { amount });

export default api;

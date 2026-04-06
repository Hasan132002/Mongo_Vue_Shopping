import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json"
  }
});

function authHeader() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const getProducts = (page = 1, limit = 10) => {
  return apiClient.get(`/products?page=${page}&limit=${limit}`);
};

export const getProductById = (id) => {
  return apiClient.get(`/products/${id}`);
};

export const getCart = () => {
  return apiClient.get("/cart", { headers: authHeader() });
};

export const addToCart = (productId, quantity) => {
  return apiClient.post("/cart", { productId, quantity }, { headers: authHeader() });
};

export const removeFromCart = (productId) => {
  return apiClient.delete(`/cart/${productId}`, { headers: authHeader() });
};

export const loginUser = (credentials) => {
  return apiClient.post("/auth/login", credentials);
};

export const registerUser = (userData) => {
  return apiClient.post("/auth/register", userData);
};

export const checkoutOrder = (shippingData) => {
  return apiClient.post("/orders/checkout", { shipping: shippingData }, { headers: authHeader() });
};

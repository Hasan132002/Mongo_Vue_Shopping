import axios from "axios";

const BASE_URL = "http://localhost:5000/api/products";

export const getProducts = async (page = 1, limit = 10) => {
  return await axios.get(`${BASE_URL}?page=${page}&limit=${limit}`);
};

export const getProductById = async (id) => {
  return await axios.get(`${BASE_URL}/${id}`);
};
export function addToCartAPI(productId, quantity, token) {
  return axios.post(
    "http://localhost:5000/api/cart",
    { productId, quantity },
    { headers: { Authorization: `Bearer ${token}` } }
  );
}


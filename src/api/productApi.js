import axios from "axios";

const API_URL = "http://localhost:3000/products";

// Get All Products
export const getProducts = () => {
  return axios.get(API_URL);
};

// Create Product
export const createProduct = (product) => {
  return axios.post(API_URL, product);
};

// Update Product
export const updateProduct = (id, product) => {
  return axios.put(`${API_URL}/${id}`, product);
};

// Delete Product
export const deleteProduct = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
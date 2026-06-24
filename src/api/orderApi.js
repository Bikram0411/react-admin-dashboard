import axios from "axios";

const API_URL = "http://localhost:3000/orders";

// Get All Orders
export const getOrders = () => {
  return axios.get(API_URL);
};

// Create Order
export const createOrder = (order) => {
  return axios.post(API_URL, order);
};

// Update Order
export const updateOrder = (id, order) => {
  return axios.put(`${API_URL}/${id}`, order);
};

// Delete Order
export const deleteOrder = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
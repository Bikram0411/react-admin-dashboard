import axios from "axios";

const BASE_URL = "http://localhost:3000";

export const getDashboardData = async () => {
  const [users, products, orders] = await Promise.all([
    axios.get(`${BASE_URL}/users`),
    axios.get(`${BASE_URL}/products`),
    axios.get(`${BASE_URL}/orders`),
  ]);

  return {
    users: users.data,
    products: products.data,
    orders: orders.data,
  };
};
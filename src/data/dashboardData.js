import users from "./users";
import products from "./products";
import orders from "./orders";

export const dashboardStats = {
  totalUsers: users.length,

  totalProducts: products.length,

  totalOrders: orders.length,

  totalRevenue: orders.reduce(
    (total, order) =>
      total + order.amount,
    0
  ),
};
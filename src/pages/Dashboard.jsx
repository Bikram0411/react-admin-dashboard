import { useEffect, useState } from "react";

import StatCard from "../components/StatCard";

import { getDashboardData } from "../api/dashboardApi";

import RecentActivity from "../components/RecentActivity";

import Loader from "../components/Loader";

import DashboardChart from "../components/DashboardChart";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  const [orders, setOrders] =
  useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data =
        await getDashboardData();

setOrders(data.orders);

      const revenue =
        data.orders.reduce(
          (total, order) =>
            total +
            Number(order.amount || 0),
          0
        );

      setStats({
        totalUsers:
          data.users.length,

        totalProducts:
          data.products.length,

        totalOrders:
          data.orders.length,

        totalRevenue:
          revenue,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <h2 className="text-2xl">
       <Loader />
      </h2>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <StatCard
          title="Total Users"
          value={stats.totalUsers}
        />

        <StatCard
          title="Products"
          value={stats.totalProducts}
        />

        <StatCard
          title="Orders"
          value={stats.totalOrders}
        />

        <StatCard
          title="Revenue"
          value={`$${stats.totalRevenue}`}
        />

      </div>


      <DashboardChart
  orders={orders}
/>

      <div className="mt-6">
  <RecentActivity />
</div>


    </div>
  );
}

export default Dashboard;
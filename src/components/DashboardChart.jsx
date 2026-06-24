import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function DashboardChart({ orders }) {
  const chartData = orders.map(
    (order, index) => ({
      name: `Order ${index + 1}`,
      revenue: Number(order.amount),
    })
  );

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow mt-6">

      <h2 className="text-xl font-bold mb-4">
        Revenue Chart
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="revenue" />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default DashboardChart;
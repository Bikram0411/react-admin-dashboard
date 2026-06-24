function RecentOrders() {
  const orders = [
    {
      id: "#123",
      customer: "John",
      amount: "$120",
      status: "Delivered",
    },
    {
      id: "#124",
      customer: "Alex",
      amount: "$80",
      status: "Pending",
    },
  ];

  return (
    <div className="bg-white p-5 rounded shadow">
      <h2 className="font-bold mb-4">
        Recent Orders
      </h2>

      <table className="w-full">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.amount}</td>
              <td>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentOrders;
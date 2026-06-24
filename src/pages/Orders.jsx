import { useEffect, useState } from "react";

import {
  getOrders,
  createOrder,
  updateOrder,
  deleteOrder,
} from "../api/orderApi";

function Orders() {
  const [orders, setOrders] = useState([]);

  const [searchTerm, setSearchTerm] =
  useState("");

const [statusFilter,
  setStatusFilter] =
  useState("All");

  const [customer, setCustomer] =
    useState("");

  const [product, setProduct] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [status, setStatus] =
    useState("Pending");

  const [editingId, setEditingId] =
    useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const response =
      await getOrders();

    setOrders(response.data);
  };

  const resetForm = () => {
    setCustomer("");
    setProduct("");
    setAmount("");
    setStatus("Pending");
    setEditingId(null);
  };

  const addOrder = async () => {
    const newOrder = {
      customer,
      product,
      amount: Number(amount),
      status,
    };

    await createOrder(newOrder);

    loadOrders();
    resetForm();
  };

  const editOrder = (order) => {
    setEditingId(order.id);

    setCustomer(order.customer);
    setProduct(order.product);
    setAmount(order.amount);
    setStatus(order.status);
  };

  const handleUpdate = async () => {
    const updatedOrder = {
      customer,
      product,
      amount: Number(amount),
      status,
    };

    await updateOrder(
      editingId,
      updatedOrder
    );

    loadOrders();
    resetForm();
  };

  const handleDelete = async (id) => {

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this user?"
    );

  if (!confirmDelete) return;

  await deleteUser(id);

  loadUsers();

  toast.error(
    "User Deleted"
  );
};


  const filteredOrders =
  orders.filter((order) => {

    const matchesSearch =
      order.customer
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        ) ||
      order.product
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        );

    const matchesStatus =
      statusFilter === "All"
        ? true
        : order.status ===
          statusFilter;

    return (
      matchesSearch &&
      matchesStatus
    );
  });
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Orders Management
      </h1>

      <div className="bg-white p-5 rounded-lg shadow mb-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">

          <input
            type="text"
            placeholder="Customer"
            value={customer}
            onChange={(e) =>
              setCustomer(
                e.target.value
              )
            }
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Product"
            value={product}
            onChange={(e) =>
              setProduct(
                e.target.value
              )
            }
            className="border p-2 rounded"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) =>
              setAmount(
                e.target.value
              )
            }
            className="border p-2 rounded"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
            className="border p-2 rounded"
          >
            <option>
              Pending
            </option>
            <option>
              Processing
            </option>
            <option>
              Delivered
            </option>
          </select>

        </div>

        <button
          onClick={
            editingId
              ? handleUpdate
              : addOrder
          }
          className="bg-green-500 text-white px-5 py-2 rounded mt-4"
        >
          {editingId
            ? "Update Order"
            : "Add Order"}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-4">

  <input
    type="text"
    placeholder="Search customer or product..."
    value={searchTerm}
    onChange={(e) =>
      setSearchTerm(
        e.target.value
      )
    }
    className="
      border
      p-2
      rounded
      flex-1
    "
  />

  <select
    value={statusFilter}
    onChange={(e) =>
      setStatusFilter(
        e.target.value
      )
    }
    className="
      border
      p-2
      rounded
    "
  >
    <option value="All">
      All Status
    </option>

    <option value="Pending">
      Pending
    </option>

    <option value="Processing">
      Processing
    </option>

    <option value="Delivered">
      Delivered
    </option>

  </select>

</div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-4">
                Customer
              </th>

              <th className="p-4">
                Product
              </th>

              <th className="p-4">
                Amount
              </th>

              <th className="p-4">
                Status
              </th>

              <th className="p-4">
                Actions
              </th>
            </tr>
          </thead>

         <tbody>

  {filteredOrders.length === 0 ? (
    <tr>
      <td
        colSpan="5"
        className="
          text-center
          py-6
        "
      >
        No orders found
      </td>
    </tr>
  ) : (

    filteredOrders.map(
      (order) => (
        <tr
          key={order.id}
          className="border-t"
        >
          <td className="p-4">
            {order.customer}
          </td>

          <td className="p-4">
            {order.product}
          </td>

          <td className="p-4">
            ${order.amount}
          </td>

          <td className="p-4">
            {order.status}
          </td>

          <td className="p-4">

            <button
              onClick={() =>
                editOrder(order)
              }
              className="
                bg-blue-500
                text-white
                px-3
                py-1
                rounded
                mr-2
              "
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleDelete(
                  order.id
                )
              }
              className="
                bg-red-500
                text-white
                px-3
                py-1
                rounded
              "
            >
              Delete
            </button>

          </td>
        </tr>
      )
    )

  )}

</tbody>

        </table>
      </div>
    </div>
  );
}

export default Orders;
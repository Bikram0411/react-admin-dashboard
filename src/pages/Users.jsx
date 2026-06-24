import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  getUsers,
  createUser,
  deleteUser,
  updateUser,
} from "../api/userApi";

function Users() {
  const [users, setUsers] = useState([]);

  const [searchTerm, setSearchTerm] =
  useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [editingId, setEditingId] =
    useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  // Load Users

  const loadUsers = async () => {
    try {
      const response =
        await getUsers();

      setUsers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Add User

 const addUser = async () => {
  if (!name || !email) return;

  const newUser = {
    name,
    email,
  };

  try {
    await createUser(newUser);

    setName("");
    setEmail("");

    loadUsers();

    toast.success(
      "User Added Successfully"
    );
  } catch (error) {
    console.error(error);

    toast.error(
      "Failed to add user"
    );
  }
};

  // Delete User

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

  // Edit User

  const editUser = (user) => {
    setEditingId(user.id);

    setName(user.name);

    setEmail(user.email);
  };

  // Update User

  const handleUpdate =
    async () => {
      const updatedUser = {
        name,
        email,
      };

      try {
        await updateUser(
          editingId,
          updatedUser
        );

        setEditingId(null);

        setName("");
        setEmail("");

        loadUsers();
      } catch (error) {
        console.error(error);
      }
      toast.error(
  "User Deleted"
);
    };


    const filteredUsers =
  users.filter(
    (user) =>
      user.name
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        ) ||
      user.email
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Users Management
      </h1>

      {/* Form */}

      <div className="bg-white p-5 rounded-lg shadow mb-6">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="border p-2 rounded"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="border p-2 rounded"
          />
        </div>

        <button
          onClick={
            editingId
              ? handleUpdate
              : addUser
          }
          className="bg-blue-500 text-white px-5 py-2 rounded mt-4"
        >
          {editingId
            ? "Update User"
            : "Add User"}
        </button>
      </div>


      <input
  type="text"
  placeholder="Search users..."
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
    w-full
    mb-4
  "
/>

      {/* Users Table */}

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-4">
                #
              </th>

              <th className="p-4">
                Name
              </th>

              <th className="p-4">
                Email
              </th>

              <th className="p-4">
                Actions
              </th>
            </tr>
          </thead>

         <tbody>
  {filteredUsers.length === 0 ? (
    <tr>
      <td
        colSpan="4"
        className="text-center py-6"
      >
        No users found
      </td>
    </tr>
  ) : (
    filteredUsers.map((user, index) => (
      <tr
        key={user.id}
        className="border-t"
      >
        <td className="p-4">
          {index + 1}
        </td>

        <td className="p-4">
          {user.name}
        </td>

        <td className="p-4">
          {user.email}
        </td>

        <td className="p-4">
          <button
            onClick={() =>
              editUser(user)
            }
            className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
          >
            Edit
          </button>

          <button
            onClick={() =>
              handleDelete(user.id)
            }
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        </td>
      </tr>
    ))
  )}
</tbody>

        </table>
      </div>
    </div>
  );
}

export default Users;
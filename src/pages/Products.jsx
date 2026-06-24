import { useEffect, useState } from "react";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/productApi";

function Products() {
  const [products, setProducts] = useState([]);

  const [searchTerm, setSearchTerm] =
  useState("");

const [selectedCategory,
  setSelectedCategory] =
  useState("All");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await getProducts();
      setProducts(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const resetForm = () => {
    setName("");
    setPrice("");
    setCategory("");
    setImage("");
    setEditingId(null);
  };

  const addProduct = async () => {
    if (!name || !price || !category || !image) return;

    const newProduct = {
      name,
      price: Number(price),
      category,
      image,
    };

    await createProduct(newProduct);

    loadProducts();
    resetForm();
  };

  const editProduct = (product) => {
    setEditingId(product.id);

    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);
    setImage(product.image);
  };

  const handleUpdate = async () => {
    const updatedProduct = {
      name,
      price: Number(price),
      category,
      image,
    };

    await updateProduct(
      editingId,
      updatedProduct
    );

    loadProducts();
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

  const filteredProducts =
  products.filter((product) => {

    const matchesSearch =
      product.name
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        );

    const matchesCategory =
      selectedCategory === "All"
        ? true
        : product.category ===
          selectedCategory;

    return (
      matchesSearch &&
      matchesCategory
    );
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Products Management
      </h1>

      <div className="bg-white p-5 rounded-lg shadow mb-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="border p-2 rounded"
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) =>
              setImage(e.target.value)
            }
            className="border p-2 rounded"
          />
        </div>

        <button
          onClick={
            editingId
              ? handleUpdate
              : addProduct
          }
          className="bg-green-500 text-white px-5 py-2 rounded mt-4"
        >
          {editingId
            ? "Update Product"
            : "Add Product"}
        </button>
      </div>


      <div className="flex flex-col md:flex-row gap-4 mb-4">

  <input
    type="text"
    placeholder="Search products..."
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
    value={selectedCategory}
    onChange={(e) =>
      setSelectedCategory(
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
      All Categories
    </option>

    <option value="Mobile">
      Mobile
    </option>

    <option value="Laptop">
      Laptop
    </option>

    <option value="Accessories">
      Accessories
    </option>
  </select>

</div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-4">Image</th>
              <th className="p-4">Name</th>
              <th className="p-4">Price</th>
              <th className="p-4">Category</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>

  {filteredProducts.length === 0 ? (
    <tr>
      <td
        colSpan="5"
        className="
          text-center
          py-6
        "
      >
        No products found
      </td>
    </tr>
  ) : (

    filteredProducts.map(
      (product) => (
        <tr
          key={product.id}
          className="border-t"
        >
          <td className="p-4">
            <img
              src={product.image}
              alt={product.name}
              className="
                w-16
                h-16
                object-cover
                rounded
              "
            />
          </td>

          <td className="p-4">
            {product.name}
          </td>

          <td className="p-4">
            ${product.price}
          </td>

          <td className="p-4">
            {product.category}
          </td>

          <td className="p-4">
            <button
              onClick={() =>
                editProduct(
                  product
                )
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
                  product.id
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

export default Products;
import {
  FaHome,
  FaUsers,
  FaBox,
  FaShoppingCart,
  FaTimes,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

import { useSidebar } from "../context/SidebarContext";

function Sidebar() {
  const { isOpen, setIsOpen } = useSidebar();

  const menuClass = ({ isActive }) =>
    isActive
      ? "flex items-center gap-3 bg-blue-500 p-3 rounded"
      : "flex items-center gap-3 p-3 hover:bg-gray-700 rounded";

  return (
    <>
      {/* Mobile Overlay */}

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}

      <div
        className={`
          fixed lg:static
          top-0 left-0
          h-100%
          w-64
          bg-gray-900
          text-white
          p-5
          z-50
          transform
          transition-transform
          duration-300

          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }

          lg:translate-x-0
        `}
      >
        <div className="flex justify-between items-center mb-8">

          <h1 className="text-2xl font-bold">
            Admin Panel
          </h1>

          <button
            className="lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <FaTimes />
          </button>

        </div>

        <ul className="space-y-3">
          <li>
            <NavLink
              to="/"
              className={menuClass}
            >
              <FaHome />
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/users"
              className={menuClass}
            >
              <FaUsers />
              Users
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/products"
              className={menuClass}
            >
              <FaBox />
              Products
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/orders"
              className={menuClass}
            >
              <FaShoppingCart />
              Orders
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Sidebar;
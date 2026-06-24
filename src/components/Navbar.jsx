import { FaBars, FaBell, FaMoon, FaSun } from "react-icons/fa";

import { useSidebar } from "../context/SidebarContext";
import { useTheme } from "../context/ThemeContext";

import SearchBar from "./SearchBar";
import ProfileDropdown from "./ProfileDropdown";

function Navbar() {
  const { setIsOpen } = useSidebar();
  const { darkMode, setDarkMode } = useTheme();

  return (
    <div className="bg-white shadow p-4">
      <div className="flex items-center justify-between">

        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden"
            onClick={() => setIsOpen(true)}
          >
            <FaBars size={20} />
          </button>

          <h2 className="text-xl font-bold">
            Admin Dashboard
          </h2>
        </div>

        {/* Center Section */}
        <div className="hidden md:block">
          <SearchBar />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5">

          {/* Notification */}
          <div className="relative cursor-pointer">
            <FaBell size={20} />

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              3
            </span>
          </div>

          {/* Profile */}
          <ProfileDropdown />

          {/* Dark Mode */}
          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
          >
            {darkMode ? (
              <FaSun size={20} />
            ) : (
              <FaMoon size={20} />
            )}
          </button>

        </div>

      </div>
    </div>
  );
}

export default Navbar;
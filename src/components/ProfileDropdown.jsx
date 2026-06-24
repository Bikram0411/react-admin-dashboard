import { useState } from "react";

function ProfileDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="font-semibold"
      >
        Admin
      </button>

      {open && (
        <div className="absolute right-0 mt-2 bg-white shadow rounded w-40">
          <p className="p-2 hover:bg-gray-100">
            Profile
          </p>

          <p className="p-2 hover:bg-gray-100">
            Settings
          </p>

          <p className="p-2 hover:bg-gray-100">
            Logout
          </p>
        </div>
      )}
    </div>
  );
}

export default ProfileDropdown;
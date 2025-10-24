import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Sidebar = ({ setShowCreateTask }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const [profilePic, setProfilePic] = useState(currentUser.profilePic || "");

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
        currentUser.profilePic = reader.result;
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setProfilePic("");
    currentUser.profilePic = "";
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  };

  const linkClass = (path) =>
    `relative flex items-center gap-3 px-4 py-3 text-base rounded-lg font-medium transition duration-300 ease-in-out group ${
      location.pathname === path
        ? "bg-white bg-opacity-60 text-blue-700 shadow-inner"
        : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
    }`;

  return (
    <aside className="w-72 h-screen sticky top-0 flex flex-col overflow-y-auto bg-gradient-to-b from-white via-gray-50 to-blue-50 text-gray-800 shadow-xl border-r border-gray-200 z-10">
      <div className="p-6 flex flex-col items-center border-b border-gray-200 bg-white bg-opacity-60">
        {profilePic ? (
          <div className="relative">
            <img
              src={profilePic}
              alt="Admin"
              className="w-28 h-28 rounded-full object-cover bg-blue-50 ring ring-blue-300 shadow-lg transition-transform hover:scale-105 hover:ring-blue-500 hover:shadow-xl"
            />
            <button
              onClick={handleRemoveImage}
              className="absolute bottom-0 right-0 bg-red-600 text-white text-sm rounded-full p-1 shadow-lg"
            >
              ❌
            </button>
          </div>
        ) : (
          <div className="w-28 h-28 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg ring ring-blue-400">
            A
          </div>
        )}

        {!profilePic && (
          <label
            htmlFor="profilePicInput"
            className="mt-4 bg-blue-600 text-white py-1.5 px-4 rounded-md shadow-sm text-sm cursor-pointer hover:bg-blue-700"
          >
            📷 Add Photo
          </label>
        )}
        <input
          type="file"
          id="profilePicInput"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />

        <p className="mt-4 text-xl font-semibold">{currentUser.fullName || "Admin"}</p>
        <p className="text-sm text-gray-500">{currentUser.email}</p>

        <nav className="flex-1 p-4 space-y-2 w-full">
          <Link to="/admin/dashboard" className={linkClass("/admin/dashboard")}>
            📊 Dashboard
          </Link>
          <Link to="/admin/tasks" className={linkClass("/admin/tasks")}>
            🗂️ Manage Tasks
          </Link>
          <Link to="/admin/create-task" className={linkClass("/admin/create-task")}>
            ✍️ Create Task
          </Link>
          <Link to="/admin/users" className={linkClass("/admin/users")}>
            👥 Manage Users
          </Link>
          <div className="mt-6 px-2 text-sm text-gray-500">
            Team Members:{" "}
            <span className="text-gray-700 font-bold">{users.length}</span>
          </div>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto mx-auto mb-6 bg-blue-100 text-blue-700 hover:bg-blue-200 text-sm font-medium py-1.5 px-4 rounded-md shadow-sm w-fit"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

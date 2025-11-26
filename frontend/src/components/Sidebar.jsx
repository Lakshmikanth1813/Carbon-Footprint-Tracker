import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="w-64 bg-green-700 text-white flex flex-col">
      <div className="p-5 text-2xl font-bold border-b border-green-500">
        🌱 Carbon Tracker
      </div>
      <nav className="flex flex-col gap-4 p-4 text-lg">
        <button
          className={`hover:bg-green-600 p-2 rounded ${
            isActive("/dashboard") ? "bg-green-800" : ""
          }`}
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>
        <button
          className={`hover:bg-green-600 p-2 rounded ${
            isActive("/log-activity") ? "bg-green-800" : ""
          }`}
          onClick={() => navigate("/log-activity")}
        >
          Log Activity
        </button>
        <button
          className={`hover:bg-green-600 p-2 rounded ${
            isActive("/activity-list") ? "bg-green-800" : ""
          }`}
          onClick={() => navigate("/activity-list")}
        >
          Activity List
        </button>
        <button
          className={`hover:bg-green-600 p-2 rounded ${
            isActive("/achievements") ? "bg-green-800" : ""
          }`}
          onClick={() => navigate("/achievements")}
        >
          Achievements
        </button>
        <button
          className="hover:bg-red-600 mt-auto p-2 rounded"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;

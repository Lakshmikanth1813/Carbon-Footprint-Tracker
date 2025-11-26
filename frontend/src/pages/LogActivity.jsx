import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import axiosInstance from "../api/axiosInstance";

const LogActivity = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    activity: "",
    amount: "",
    unit: "km",
    date: new Date().toISOString().split("T")[0],
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axiosInstance.post("/activities", formData);
      alert("Activity logged successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Error logging activity:", err);
      const errorMessage = err.response?.data?.message || err.message || "Failed to log activity. Please check your connection and try again.";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Log Activity 📝</h1>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-lg shadow-lg"
          >
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Activity Type
              </label>
              <select
                value={formData.activity}
                onChange={(e) =>
                  setFormData({ ...formData, activity: e.target.value })
                }
                className="w-full p-3 border rounded-lg"
                required
              >
                <option value="">Select activity...</option>
                <option value="car">Car Travel</option>
                <option value="bus">Bus</option>
                <option value="train">Train</option>
                <option value="flight">Flight</option>
                <option value="electricity">Electricity Usage</option>
                <option value="gas">Natural Gas</option>
                <option value="food">Food Consumption</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Amount
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="flex-1 p-3 border rounded-lg"
                  placeholder="Enter amount"
                  required
                />
                <select
                  value={formData.unit}
                  onChange={(e) =>
                    setFormData({ ...formData, unit: e.target.value })
                  }
                  className="p-3 border rounded-lg"
                >
                  <option value="km">km</option>
                  <option value="miles">miles</option>
                  <option value="kWh">kWh</option>
                  <option value="liters">liters</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full p-3 border rounded-lg"
                required
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
              >
                {loading ? "Logging..." : "Log Activity"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                disabled={loading}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-lg transition disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LogActivity;

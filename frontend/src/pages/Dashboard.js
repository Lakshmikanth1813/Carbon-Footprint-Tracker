import React from "react";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  // Dummy Data
  const activities = [
    { id: 1, name: "Car Travel", carbon: "5.2 kg CO₂" },
    { id: 2, name: "Electricity Usage", carbon: "3.1 kg CO₂" },
    { id: 3, name: "Public Transport", carbon: "1.8 kg CO₂" },
  ];
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <div className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Welcome Back, User! 👋</h1>
          <div className="bg-green-200 text-green-800 px-3 py-1 rounded">
            Total Carbon Saved: <b>12.5 kg CO₂</b>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <div className="bg-white shadow rounded-lg p-4 col-span-2">
            <h2 className="text-xl font-semibold mb-4">Recent Activities</h2>
            <ul className="space-y-3">
              {activities.map((act) => (
                <li
                  key={act.id}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <span>{act.name}</span>
                  <span className="text-green-700 font-semibold">{act.carbon}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Suggestions */}
          <div className="bg-white shadow rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-4">Eco Tips 💡</h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>🚶‍♂️ Walk short distances instead of driving.</li>
              <li>💡 Switch to LED bulbs to save energy.</li>
              <li>🌊 Save water by turning off taps while brushing.</li>
              <li>🛍 Use reusable bags instead of plastic.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

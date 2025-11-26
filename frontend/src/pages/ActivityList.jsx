import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import Sidebar from "../components/Sidebar";

const ActivityList = () => {
  const navigate = useNavigate();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await axiosInstance.get("/activities");
        setActivities(res.data);
      } catch (err) {
        console.error("Error fetching activities", err);
        setActivities([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4">Your Logged Activities 📋</h1>
        {loading ? (
          <p>Loading activities...</p>
        ) : activities.length === 0 ? (
          <div className="bg-white shadow rounded-lg p-6">
            <p>No activities found. Start logging your carbon footprint!</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white shadow rounded-lg">
            <table className="w-full border border-gray-300">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">Activity</th>
                  <th className="p-2 border">Carbon Impact (kg CO₂)</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((activity) => (
                  <tr key={activity.id} className="text-center">
                    <td className="p-2 border">{activity.date}</td>
                    <td className="p-2 border">{activity.name}</td>
                    <td className="p-2 border">{activity.carbonImpact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityList;

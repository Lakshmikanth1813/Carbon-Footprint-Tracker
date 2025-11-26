import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import Sidebar from "../components/Sidebar";

const Achievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const res = await axiosInstance.get("/achievements");
        setAchievements(res.data);
      } catch (err) {
        console.error("Error fetching achievements", err);
        setAchievements([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    };
    fetchAchievements();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4">Your Achievements 🏆</h1>
        {loading ? (
          <p>Loading achievements...</p>
        ) : achievements.length === 0 ? (
          <div className="bg-white shadow rounded-lg p-6">
            <p>No achievements yet. Keep going! 🚀</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((a) => (
              <div key={a.id} className="p-4 bg-white shadow rounded-lg">
                <h2 className="text-lg font-semibold">{a.title}</h2>
                <p className="text-gray-600">{a.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Achievements;

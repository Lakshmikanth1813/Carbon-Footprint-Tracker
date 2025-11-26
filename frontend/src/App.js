import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Achievements from "./pages/Achievements";
import ActivityList from "./pages/ActivityList";
import LogActivity from "./pages/LogActivity";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/log-activity" element={<LogActivity />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/activity-list" element={<ActivityList />} />
      </Routes>
    </Router>
  );
}

export default App;

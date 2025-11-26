import React, { useState } from "react";
import AuthForm from "../components/AuthForm";
import axios from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate(); // ✅ React Router navigation

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/auth/login", formData);

      localStorage.setItem("token", response.data.token);

      alert("Login successful!");
      navigate("/dashboard"); // ✅ Smooth SPA navigation
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <AuthForm
        type="login"
        onSubmit={handleLogin}
        formData={formData}
        setFormData={setFormData}
      />
    </div>
  );
};

export default Login;

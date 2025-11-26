import React, { useState } from "react";
import AuthForm from "../components/AuthForm";
import axios from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/auth/register", formData);

      // Save token to localStorage
      localStorage.setItem("token", response.data.token);

      alert("Registration successful!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <AuthForm
        type="register"
        onSubmit={handleRegister}
        formData={formData}
        setFormData={setFormData}
      />
    </div>
  );
};
export default Register;
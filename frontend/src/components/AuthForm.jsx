import React from "react";
import { Link } from "react-router-dom";

const AuthForm = ({ type, onSubmit, formData, setFormData }) => {
  const isLogin = type === "login";

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
        {isLogin ? "Login to Your Account" : "Create a New Account"}
      </h2>

      <form onSubmit={onSubmit} className="space-y-5">
        {!isLogin && (
          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 border rounded-lg"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-lg"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded-lg"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
        >
          {isLogin ? "Login" : "Register"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-gray-500">
        {isLogin ? (
          <>
            Don't have an account?{" "}
            <Link to="/register" className="text-green-600 font-semibold hover:underline">
              Register
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link to="/login" className="text-green-600 font-semibold hover:underline">
              Login
            </Link>
          </>
        )}
      </p>
    </div>
  );
};

export default AuthForm;

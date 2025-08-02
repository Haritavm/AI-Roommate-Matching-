import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMatching } from "../context/MatchingContext";

const Signup = () => {
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { dispatch } = useMatching();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (role === "user") {
      dispatch({ type: "SET_CURRENT_USER", payload: { email } });
      navigate("/post-signup-questions");
    } else {
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-50">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          Sign Up
        </h2>
        <div className="flex justify-center gap-4 mb-6">
          <button
            className={`px-4 py-2 rounded-full font-semibold border transition-all duration-200 ${
              role === "user"
                ? "bg-purple-500 text-white"
                : "bg-white text-purple-700 border-purple-300"
            }`}
            onClick={() => setRole("user")}
          >
            User
          </button>
          <button
            className={`px-4 py-2 rounded-full font-semibold border transition-all duration-200 ${
              role === "admin"
                ? "bg-purple-500 text-white"
                : "bg-white text-purple-700 border-purple-300"
            }`}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <label className="block mb-2 text-purple-700 font-medium">
            Email
          </label>
          <input
            type="email"
            className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label className="block mb-2 text-purple-700 font-medium">
            Password
          </label>
          <input
            type="password"
            className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Create a password"
          />
          <label className="block mb-2 text-purple-700 font-medium">
            Confirm Password
          </label>
          <input
            type="password"
            className="w-full mb-6 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Confirm your password"
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-400 text-white font-semibold py-3 rounded-lg shadow-lg hover:from-purple-600 hover:to-pink-500 transition-all duration-200 mb-4"
          >
            Sign Up as {role.charAt(0).toUpperCase() + role.slice(1)}
          </button>
        </form>
        <div className="text-center text-sm text-purple-700">
          Already have an account?{" "}
          <Link to="/login" className="underline font-semibold">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;

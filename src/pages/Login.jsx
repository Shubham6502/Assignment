import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "testuser" && password === "Test123") {
      setError("");
      navigate("/list");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center
      bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900">

      {/* Glass Card */}
      <div className="
        w-full max-w-md
        bg-white/10 backdrop-blur-xl
        border border-white/20
        rounded-2xl shadow-2xl
        p-8 text-white
      ">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-gray-300 mb-8">
          Employee Management System
        </p>

        {/* Username */}
        <div className="mb-5">
          <label className="text-sm text-gray-300">Username</label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="
              w-full mt-2 px-4 py-3 rounded-xl
              bg-white/10 border border-white/20
              focus:outline-none focus:ring-2 focus:ring-indigo-400
              placeholder-gray-400
            "
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="text-sm text-gray-300">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full mt-2 px-4 py-3 rounded-xl
              bg-white/10 border border-white/20
              focus:outline-none focus:ring-2 focus:ring-purple-400
              placeholder-gray-400
            "
          />
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">
            {error}
          </p>
        )}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="
            w-full py-3 rounded-xl font-semibold
            bg-gradient-to-r from-indigo-500 to-purple-600
            hover:from-indigo-600 hover:to-purple-700
            transition-all duration-300
            shadow-lg hover:scale-[1.02]
          "
        >
          Login
        </button>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Secure Employee Portal
        </p>
      </div>
    </div>
  );
}
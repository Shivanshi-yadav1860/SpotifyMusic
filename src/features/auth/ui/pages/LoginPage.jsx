import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../../state/authSlice";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  // Redirect on successful login
  useEffect(() => {
    if (auth.status === "succeeded" && auth.token) {
      navigate("/dashboard");
    }
  }, [auth.status, auth.token, navigate]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-white">
      <div className="w-full max-w-md px-6">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black font-bold">
            S
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-8 leading-tight">
          Log in to <br /> start listening
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-4">
            <label className="text-sm text-gray-300 block mb-2">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              required
              className="w-full bg-black border border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:border-white"
            />
          </div>
          {/* Password */}
          <div className="mb-4">
            <label className="text-sm text-gray-300 block mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-black border border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:border-white"
            />
          </div>
          {/* Submit */}
          <button
            type="submit"
            disabled={auth.status === "loading"}
            className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-3 rounded-full transition disabled:opacity-50"
          >
            {auth.status === "loading" ? "Logging in..." : "Log In"}
          </button>
          {auth.error && (
            <p className="text-red-500 text-center mt-2" role="alert">
              {auth.error}
            </p>
          )}
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-gray-700"></div>
          <span className="text-gray-400 text-sm">or</span>
          <div className="flex-1 h-px bg-gray-700"></div>
        </div>

        {/* Social Buttons */}
        <div className="space-y-3">
          <button className="w-full border border-gray-600 py-3 rounded-full flex items-center justify-center gap-3 hover:border-white transition">
            📱 Sign in with phone number
          </button>
          <button className="w-full border border-gray-600 py-3 rounded-full flex items-center justify-center gap-3 hover:border-white transition">
            🌐 Sign in with Google
          </button>
          <button className="w-full border border-gray-600 py-3 rounded-full flex items-center justify-center gap-3 hover:border-white transition">
            🍎 Sign in with Apple
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;



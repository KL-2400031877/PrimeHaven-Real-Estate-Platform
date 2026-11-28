import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "/api/auth/login",
        {
          username: username,
          password: password,
        }
      );

      console.log("Login response:", response.data);

      // Get JWT token from backend response
      const token =
        response.data?.token ||
        response.data?.jwt ||
        response.data?.accessToken ||
        (typeof response.data === "string"
          ? response.data
          : null);

      // Make sure a token was actually received
      if (!token) {
        console.error(
          "No JWT token received from server:",
          response.data
        );

        setError("Login successful, but JWT token was not received.");
        return;
      }

      // Save JWT token
      localStorage.setItem("token", token);

      // Save username
      localStorage.setItem("username", username);

      console.log("JWT token saved successfully.");

      alert("Login successful!");

      // Go to Properties page
      navigate("/properties");

    } catch (err) {
      console.error("Login error:", err);

      if (err.response) {
        setError(
          err.response.data?.message ||
          "Invalid username or password."
        );
      } else {
        setError("Unable to connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-700">
          Welcome Back
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Login to PrimeHaven
        </p>

        <form onSubmit={handleLogin} className="mt-8">

          {/* Username */}
          <label className="block font-medium">
            Username
          </label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            className="w-full border rounded-lg px-4 py-3 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Password */}
          <label className="block font-medium mt-5">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full border rounded-lg px-4 py-3 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm mt-4 text-center">
              {error}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6 hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center text-gray-500 mt-6">
          Don't have an account?

          <Link
            to="/register"
            className="text-blue-600 font-semibold ml-1"
          >
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;
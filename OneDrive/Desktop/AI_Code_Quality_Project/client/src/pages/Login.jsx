import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const cleanEmail = email.trim();

    if (!cleanEmail || !password) {
      setError("Please enter email and password.");
      return;
    }

    setLoading(true);

    try {
      await login(cleanEmail, password);

      // If user was redirected to login from a protected page,
      // return them there. Otherwise go to dashboard.
      const from = location.state?.from || "/dashboard";

      navigate(from, { replace: true });
    } catch (err) {
      console.error("Login error:", err);

      setError(
        err?.message || "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link
            to="/"
            className="text-3xl font-bold text-blue-400 hover:text-blue-300"
          >
            AI Code Quality
          </Link>

          <p className="text-gray-400 mt-3">
            Login to your account
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

          <h1 className="text-3xl font-bold mb-2">
            Welcome Back
          </h1>

          <p className="text-gray-400 mb-8">
            Login to continue analyzing your code.
          </p>

          {/* Error */}
          {error && (
            <div className="mb-5 bg-red-950/40 border border-red-800 rounded-lg p-4">
              <p className="text-red-400">
                ⚠️ {error}
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-gray-300 mb-2"
              >
                Email
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                disabled={loading}
                autoComplete="email"
                className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-gray-300 mb-2"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                disabled={loading}
                autoComplete="current-password"
                className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 disabled:cursor-not-allowed rounded-lg py-3 font-semibold transition"
            >
              {loading ? "Logging in..." : "🔑 Login"}
            </button>
          </form>

          {/* Signup */}
          <p className="text-center text-gray-400 mt-7">
            Don't have an account?{" "}

            <Link
              to="/signup"
              className="text-blue-400 hover:text-blue-300 font-semibold"
            >
              Create Account
            </Link>
          </p>

          {/* Home */}
          <div className="text-center mt-5">
            <Link
              to="/"
              className="text-gray-500 hover:text-gray-300 text-sm"
            >
              ← Back to Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
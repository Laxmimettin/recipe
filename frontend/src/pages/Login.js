import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const login = async () => {
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch (err) {
      alert(err.response?.data || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        {/* Food image banner */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-t-3xl p-8 text-center">
          <div className="text-6xl mb-2">👨‍🍳</div>
          <h2 className="text-3xl font-bold text-white">Welcome Back!</h2>
          <p className="text-purple-200 mt-1">Sign in to your recipe world</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-b-3xl p-8 shadow-2xl">
          <input
            className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-3 mb-4 rounded-xl focus:outline-none focus:border-purple-400 transition"
            placeholder="📧 Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-3 mb-6 rounded-xl focus:outline-none focus:border-purple-400 transition"
            placeholder="🔒 Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={login}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-xl font-bold text-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login 🚀"}
          </button>

          <p className="text-gray-400 mt-4 text-sm text-center">
            Don't have an account?{" "}
            <Link to="/register" className="text-pink-400 hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const register = async () => {
    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/auth/register", {
        username,
        email,
        password,
      });
      alert("Registered Successfully! 🎉");
      nav("/login");
    } catch (err) {
      alert(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-10 right-10 w-64 h-64 bg-green-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-t-3xl p-8 text-center">
          <div className="text-6xl mb-2">🌿</div>
          <h2 className="text-3xl font-bold text-white">Create Account</h2>
          <p className="text-green-100 mt-1">Join the AI recipe revolution</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-b-3xl p-8 shadow-2xl">
          <input
            placeholder="👤 Username"
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-3 mb-4 rounded-xl focus:outline-none focus:border-green-400 transition"
          />
          <input
            placeholder="📧 Email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-3 mb-4 rounded-xl focus:outline-none focus:border-green-400 transition"
          />
          <input
            type="password"
            placeholder="🔒 Password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-3 mb-6 rounded-xl focus:outline-none focus:border-green-400 transition"
          />

          <button
            onClick={register}
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-3 rounded-xl font-bold text-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Register 🌟"}
          </button>

          <p className="text-gray-400 mt-4 text-sm text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-green-400 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

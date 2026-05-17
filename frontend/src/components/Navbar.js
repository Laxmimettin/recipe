import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    nav("/");
  };

  return (
    <nav className="bg-black/40 backdrop-blur-md border-b border-white/10 text-white px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link to="/dashboard" className="flex items-center gap-2">
        <span className="text-3xl">🍲</span>
        <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
          AI Recipe
        </span>
      </Link>

      <div className="flex items-center gap-6">
        <Link
          to="/dashboard"
          className="hover:text-orange-400 transition font-medium"
        >
          Dashboard
        </Link>
        <Link
          to="/history"
          className="hover:text-orange-400 transition font-medium"
        >
          History
        </Link>
        <button
          onClick={logout}
          className="bg-gradient-to-r from-red-500 to-pink-600 px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

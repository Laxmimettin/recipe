import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/recipe/history", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setHistory(res.data.reverse());
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* Header banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-8 py-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 text-8xl flex items-center justify-around pointer-events-none select-none">
          <span>📖</span><span>🍲</span><span>✨</span><span>🍴</span>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold">Recipe History 📊</h1>
          <p className="text-purple-200 mt-1">All your past AI-generated recipes</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {loading && (
          <div className="text-center py-20 text-gray-500">
            <div className="text-6xl mb-4 animate-spin">⏳</div>
            <p>Loading your history...</p>
          </div>
        )}

        {!loading && history.length === 0 && (
          <div className="text-center py-20 text-gray-600">
            <div className="text-7xl mb-4">📭</div>
            <p className="text-xl">No recipes yet. Go generate one!</p>
          </div>
        )}

        <div className="space-y-4">
          {history.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition"
            >
              {/* Card header */}
              <button
                onClick={() => setExpanded(expanded === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold">
                    {history.length - index}
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      🥬 {item.ingredients}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.date ? new Date(item.date).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric",
                        hour: "2-digit", minute: "2-digit"
                      }) : ""}
                    </p>
                  </div>
                </div>
                <span className="text-gray-400 text-xl">
                  {expanded === index ? "▲" : "▼"}
                </span>
              </button>

              {/* Expanded recipe */}
              {expanded === index && (
                <div className="border-t border-white/10 px-6 py-5 bg-white/5">
                  <pre className="whitespace-pre-wrap text-gray-300 leading-relaxed font-sans text-sm">
                    {item.recipe}
                  </pre>

                  {/* Saved YouTube videos */}
                  {item.videos && item.videos.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-sm font-semibold text-gray-400 mb-3">🎬 Related Videos</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {item.videos.map((v) => (
                          <div key={v.videoId} className="rounded-xl overflow-hidden border border-white/10">
                            <iframe
                              src={`https://www.youtube.com/embed/${v.videoId}`}
                              className="w-full h-40"
                              allowFullScreen
                              title={v.title}
                            />
                            <p className="text-xs text-gray-400 p-2 truncate">{v.title}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import axios from "axios";
import { useState, useRef } from "react";
import Navbar from "../components/Navbar";

const mealTypes = [
  { value: "veg", label: "🥦 Vegetarian", color: "from-green-500 to-teal-500" },
  { value: "non-veg", label: "🍗 Non-Veg", color: "from-red-500 to-orange-500" },
  { value: "vegan", label: "🌱 Vegan", color: "from-lime-500 to-green-600" },
  { value: "dessert", label: "🍰 Dessert", color: "from-pink-500 to-rose-500" },
];

export default function Dashboard() {
  const [ingredients, setIngredients] = useState("");
  const [recipe, setRecipe] = useState("");
  const [type, setType] = useState("veg");
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [listening, setListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState("");
  const recognitionRef = useRef(null);

  const startVoice = () => {
    if (listening) return;
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    let finalTranscript = "";
    let detectedLang = "en";

    recognition.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const text = e.results[i][0].transcript;
        if (e.results[i].isFinal) {
          finalTranscript += text + " ";
          // Detect Hindi or Kannada by Unicode range
          if (/[\u0900-\u097F]/.test(text)) detectedLang = "hi";
          else if (/[\u0C80-\u0CFF]/.test(text)) detectedLang = "kn";
        } else {
          interim += text;
        }
      }
      setLiveTranscript(finalTranscript + interim);
    };

    recognition.onend = async () => {
      setListening(false);
      setLiveTranscript("");
      const raw = finalTranscript.trim();
      if (!raw) return;
      if (detectedLang === "en") {
        setIngredients(raw);
        return;
      }
      try {
        const res = await axios.get(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(raw)}&langpair=${detectedLang}|en`
        );
        const translated = res.data.responseData.translatedText;
        setIngredients(translated || raw);
      } catch {
        setIngredients(raw);
      }
    };

    recognition.onerror = () => {
      setListening(false);
      setLiveTranscript("");
    };
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const stopVoice = () => {
    recognitionRef.current?.stop();
    setListening(false);
    setLiveTranscript("");
  };

  const generate = async () => {
    if (!ingredients.trim()) return alert("Please enter ingredients!");
    try {
      setLoading(true);
      setRecipe("");
      setVideos([]);
      setVideoError(false);

      // Run recipe generation first, YouTube in parallel but don't fail if it errors
      const [res, ytResult] = await Promise.allSettled([
        axios.post(
          "http://localhost:5000/api/recipe/generate",
          { ingredients, type },
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        ),
        axios.get(`http://localhost:5000/api/recipe/youtube?query=${encodeURIComponent(ingredients + " recipe")}`),
      ]);

      if (res.status === "fulfilled") {
        setRecipe(res.value.data.recipe);
      } else {
        throw new Error(res.reason?.response?.data || "Recipe generation failed");
      }

      let savedVideos = [];
      if (ytResult.status === "fulfilled") {
        const videoItems = (ytResult.value.data || []).filter((v) => v.id?.videoId);
        if (videoItems.length > 0) {
          savedVideos = videoItems.slice(0, 6).map((v) => ({
            videoId: v.id.videoId,
            title: v.snippet?.title || "",
          }));
          setVideos(videoItems.slice(0, 6));
        } else {
          setVideoError(true);
        }
      } else {
        setVideoError(true);
      }

      // Save videos to history in background
      if (res.status === "fulfilled" && savedVideos.length > 0) {
        axios.patch(
          "http://localhost:5000/api/recipe/history/videos",
          { videos: savedVideos },
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        ).catch(() => {});
      }
    } catch (err) {
      alert(err.response?.data || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* Hero banner */}
      <div className="relative bg-gradient-to-r from-orange-600 via-pink-600 to-purple-700 px-8 py-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10 text-9xl flex items-center justify-around pointer-events-none select-none">
          <span>🍛</span><span>🥗</span><span>🍕</span><span>🍜</span><span>🥘</span>
        </div>
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl font-extrabold mb-2">What's in your fridge? 🧑‍🍳</h1>
          <p className="text-orange-100 text-lg">Enter your ingredients and let AI craft the perfect recipe</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">

        {/* Meal type selector */}
        <div>
          <h2 className="text-lg font-semibold text-gray-300 mb-3">Choose Meal Type</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {mealTypes.map((m) => (
              <button
                key={m.value}
                onClick={() => setType(m.value)}
                className={`bg-gradient-to-br ${m.color} p-4 rounded-2xl font-semibold text-white transition-all hover:scale-105 ${
                  type === m.value ? "ring-4 ring-white/50 scale-105" : "opacity-70"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input section */}
        <div className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-6">
          <h2 className="text-lg font-semibold text-gray-300 mb-4">Enter Ingredients</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && generate()}
              placeholder="e.g. tomato, onion, chicken..."
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-500 p-3 rounded-xl focus:outline-none focus:border-orange-400 transition"
            />
            <button
              onClick={startVoice}
              disabled={listening}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 px-5 py-3 rounded-xl font-semibold transition flex items-center gap-2"
            >
              🎤 Voice
            </button>
            <button
              onClick={stopVoice}
              disabled={!listening}
              className="bg-red-600 hover:bg-red-700 disabled:opacity-40 px-5 py-3 rounded-xl font-semibold transition flex items-center gap-2 animate-pulse disabled:animate-none"
            >
              ⏹ Stop
            </button>
            <button
              onClick={generate}
              disabled={loading}
              className="bg-gradient-to-r from-orange-500 to-pink-600 px-6 py-3 rounded-xl font-bold hover:opacity-90 transition disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? "⏳ Generating..." : "✨ Generate"}
            </button>
          </div>
        </div>

        {/* Live voice chat bubble */}
        {listening && (
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-lg flex-shrink-0">
              🎤
            </div>
            <div className="bg-white/10 border border-blue-500/40 rounded-2xl rounded-tl-none px-5 py-3 max-w-xl">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                <span className="text-xs text-blue-300 font-semibold">Listening...</span>
              </div>
              <p className="text-white text-sm leading-relaxed min-h-[1.25rem]">
                {liveTranscript ? liveTranscript : <span className="text-gray-500 italic">Start speaking...</span>}
              </p>
            </div>
          </div>
        )}

        {/* Recipe output */}
        {recipe && (
          <div className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500/30 to-pink-500/30 px-6 py-4 flex items-center gap-3 border-b border-white/10">
              <span className="text-3xl">📋</span>
              <h2 className="text-2xl font-bold">Your Recipe</h2>
            </div>
            <div className="p-6">
              <pre className="whitespace-pre-wrap text-gray-200 leading-relaxed font-sans">{recipe}</pre>
            </div>
          </div>
        )}

        {/* YouTube videos */}
        {videos.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>🎬</span> Watch & Cook
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {videos.map((v) => (
                <div
                  key={v.id.videoId}
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:scale-105 transition-transform"
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id.videoId}`}
                    className="w-full h-48"
                    allowFullScreen
                    title={v.snippet?.title}
                  />
                  <div className="p-3">
                    <p className="text-sm text-gray-300 line-clamp-2">{v.snippet?.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* YouTube fallback */}
        {videoError && ingredients && (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
              <span>🎬</span> Watch & Cook
            </h2>
            <p className="text-gray-400 mb-4 text-sm">YouTube API quota reached. Search directly:</p>
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(ingredients + " recipe")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition"
            >
              🔴 Search on YouTube
            </a>
          </div>
        )}

        {/* Empty state */}
        {!recipe && !loading && (
          <div className="text-center py-16 text-gray-600">
            <div className="text-7xl mb-4">🍽️</div>
            <p className="text-xl">Your AI-generated recipe will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}

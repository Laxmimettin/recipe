import { Link } from "react-router-dom";
import { useState } from "react";

const foodCards = [
  { emoji: "🍛", label: "Curry" },
  { emoji: "🍕", label: "Pizza" },
  { emoji: "🥗", label: "Salad" },
  { emoji: "🍜", label: "Noodles" },
  { emoji: "🍣", label: "Sushi" },
  { emoji: "🥘", label: "Stew" },
];

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="min-h-screen overflow-hidden relative text-gray-900">
      {/* Premium animated background */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient with vibrant colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-900" />
        
        {/* Animated gradient overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(45deg, rgba(139,92,246,0.3), rgba(236,72,153,0.2), rgba(59,130,246,0.3))",
            animation: "gradientShift 8s ease infinite",
          }}
        />

        {/* Premium animated blobs - Layer 1 */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-500/40 via-purple-500/30 to-transparent rounded-full blur-3xl -mr-48 -mt-48 animate-blob" />
        
        {/* Premium animated blobs - Layer 2 */}
        <div className="absolute top-1/3 left-0 w-80 h-80 bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-transparent rounded-full blur-3xl -ml-40 animate-blob-delayed" />
        
        {/* Premium animated blobs - Layer 3 */}
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-gradient-to-br from-purple-500/30 via-pink-500/20 to-transparent rounded-full blur-3xl -mr-48 animate-blob-slow" />

        {/* Animated gradient mesh */}
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(236, 72, 153, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)
          `,
          animation: "meshShift 15s ease-in-out infinite",
        }} />

        {/* Floating animated particles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-particle 8s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`,
              opacity: Math.random() * 0.5 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-20">
        
        {/* Animated glow circle behind hero */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-pink-400/20 via-purple-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse" style={{ animation: "glow-pulse 4s ease-in-out infinite" }} />

        {/* Hero Section */}
        <div className="max-w-3xl mx-auto text-center mb-12 relative z-20">
          {/* Animated main emoji with glow */}
          <div className="mb-8 inline-block relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 rounded-full blur-2xl opacity-60 animate-blob-glow" style={{ animation: "glow-rotate 6s linear infinite" }} />
            <div className="relative text-8xl animate-bounce-premium" style={{ animation: "premium-bounce 3s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite" }}>
              🍲
            </div>
          </div>

          {/* Animated main title */}
          <h1 className="text-6xl md:text-8xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300" style={{ animation: "titleGlow 3s ease-in-out infinite, slideDown 1s ease-out" }}>
            AI Recipe Finder
          </h1>

          {/* Animated tagline */}
          <p className="text-lg md:text-2xl text-white/80 mb-10 leading-relaxed font-light relative" style={{ animation: "fadeInUp 1s ease-out 0.2s both" }}>
            <span className="inline-block">✨ Discover</span>
            <span className="inline-block mx-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-purple-300 font-semibold animate-pulse">personalized recipes</span>
            <span className="inline-block">with AI magic</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8" style={{ animation: "fadeInUp 1s ease-out 0.4s both" }}>
            <Link to="/login">
              <button className="group relative px-8 py-4 md:px-14 md:py-6 rounded-full font-bold text-lg text-white overflow-hidden shadow-2xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-2">
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 group-hover:from-blue-500 group-hover:via-pink-500 group-hover:to-purple-500 transition-all duration-500" style={{ animation: "gradient-flow 3s ease infinite" }} />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                  backgroundImage: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                  animation: "shimmer-slide 1s infinite",
                }} />
                
                <span className="relative flex items-center justify-center gap-2">
                  Get Started <span className="animate-bounce">🚀</span>
                </span>
              </button>
            </Link>
            <Link to="/login">
              <button className="group relative px-8 py-4 md:px-14 md:py-6 rounded-full font-bold text-lg text-white border-2 border-white/30 hover:border-white/60 transition-all duration-300 transform hover:scale-110 hover:-translate-y-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                <span className="relative">Explore More →</span>
              </button>
            </Link>
          </div>
        </div>

        {/* Features Section with glass morphism */}
        <div className="max-w-5xl mx-auto w-full mb-20 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "⚡", title: "Instant Magic", desc: "Recipes in seconds", delay: 0.6 },
              { icon: "🎯", title: "Smart AI", desc: "Perfect combinations", delay: 0.8 },
              { icon: "👨‍🍳", title: "Easy Cook", desc: "Simple steps", delay: 1 },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group relative p-8 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2"
                style={{ animation: `slideUp 0.8s ease-out ${feature.delay}s both` }}
              >
                {/* Background glass effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/10 to-white/5 backdrop-blur-2xl" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                  background: "linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(59, 130, 246, 0.1))",
                }} />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block" style={{ animation: "float-icon 3s ease-in-out infinite", animationDelay: `${idx * 0.3}s` }}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-300 group-hover:to-purple-300 transition-all">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors">{feature.desc}</p>
                </div>

                {/* Glowing border on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10 blur" />
              </div>
            ))}
          </div>
        </div>

        {/* Food Categories with premium design */}
        <div className="max-w-5xl mx-auto w-full relative z-20">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300" style={{ animation: "slideDown 1s ease-out 0.3s both" }}>
            Popular Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {foodCards.map((card, idx) => (
              <div
                key={card.label}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ animation: `popIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${0.7 + idx * 0.1}s both` }}
              >
                <div className="group relative h-full bg-gradient-to-br from-white/20 via-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-125 hover:-translate-y-3 cursor-pointer overflow-hidden border border-white/20 hover:border-white/40">
                  {/* Animated background on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                    background: "linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(59, 130, 246, 0.2))",
                  }} />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center h-full">
                    <div 
                      className="text-7xl mb-3 transition-transform duration-300 inline-block"
                      style={{ 
                        animation: hoveredCard === idx ? "spin-grow 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)" : "float-gentle 3s ease-in-out infinite",
                        animationDelay: `${idx * 0.2}s`,
                      }}
                    >
                      {card.emoji}
                    </div>
                    <p className="font-bold text-white text-sm text-center group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-300 group-hover:to-purple-300 transition-all">
                      {card.label}
                    </p>
                  </div>

                  {/* Glowing border */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10 blur" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating gradient orbs in background */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-500/20 to-transparent rounded-full blur-3xl -mr-40 -mb-40 z-0 animate-float-slow" />
      </div>
    </div>
  );
}

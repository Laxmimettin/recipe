const router = require("express").Router();
const axios = require("axios");
const auth = require("../middleware/auth");
const User = require("../models/User");

// 🍲 Generate Recipe
router.post("/generate", auth, async (req, res) => {
  const { ingredients, type, videos } = req.body;

  try {
    // 🤖 AI (OpenRouter) - skip translation, send directly
    const ai = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        max_tokens: 600,
        messages: [
          {
            role: "user",
            content: `Give a concise ${type} recipe using: ${ingredients}. Format: Recipe name, Ingredients list, Steps (numbered).`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    const recipe = ai.data.choices[0].message.content;

    // 💾 Save history in background (don't await — don't block response)
    User.findById(req.user.id).then((user) => {
      user.history.push({ ingredients, recipe, videos: videos || [] });
      user.save();
    });

    res.json({ recipe });
  } catch (err) {
    console.log(err.response?.data || err.message);
    res.status(500).json("Error generating recipe");
  }
});

// 🎥 YouTube API
router.get("/youtube", async (req, res) => {
  const { query } = req.query;

  try {
    const yt = await axios.get(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=6&q=${encodeURIComponent(query)}&key=${process.env.YOUTUBE_API_KEY}`,
    );

    res.json(yt.data.items);
  } catch (err) {
    console.error("YouTube API error:", err.response?.data || err.message);
    res.status(500).json({ error: "YouTube error", details: err.response?.data });
  }
});

// 📌 Patch last history entry with videos
router.patch("/history/videos", auth, async (req, res) => {
  const { videos } = req.body;
  try {
    const user = await User.findById(req.user.id);
    const last = user.history[user.history.length - 1];
    if (last) {
      last.videos = videos;
      await user.save();
    }
    res.json("Videos saved");
  } catch (err) {
    res.status(500).json("Error saving videos");
  }
});

// 📊 HISTORY API (ADD THIS)
router.get("/history", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user.history);
  } catch (err) {
    res.status(500).json("Error fetching history");
  }
});

module.exports = router;

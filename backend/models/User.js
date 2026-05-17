const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  history: [
    {
      ingredients: String,
      recipe: String,
      date: { type: Date, default: Date.now },
      videos: [
        {
          videoId: String,
          title: String,
        },
      ],
    },
  ],
});

module.exports = mongoose.model("User", userSchema);

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require("path");
const bcrypt = require("bcrypt");

const app = express();
const PORT = 3000;
const saltRounds = 10; // ✅ define this

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/chatApp", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Message Schema
const messageSchema = new mongoose.Schema({
  user: String,
  text: String,
  time: { type: Date, default: Date.now },
});
const Message = mongoose.model("Message", messageSchema);

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: String,
});
const User = mongoose.model("User", userSchema);

// ========== CHAT ROUTES ========== //
app.get("/messages", async (req, res) => {
  const messages = await Message.find().sort({ time: 1 });
  res.json(messages);
});

app.post("/messages", async (req, res) => {
  const msg = new Message(req.body);
  await msg.save();
  res.json({ status: "ok" });
});

// ========== AUTH ROUTES ========== //
// Register
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  try {
    const hash = await bcrypt.hash(password, saltRounds);
    const user = new User({ username, password: hash });
    await user.save();
    res.json({ status: "ok" });
  } catch (err) {
    console.error("Register error:", err);
    res.json({ status: "error", error: "Username already exists" });
  }
});

// Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.json({ status: "error", error: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (match) res.json({ status: "ok" });
  else res.json({ status: "error", error: "Invalid password" });
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));


function logout() {
  localStorage.removeItem("username"); // clear login data
  window.location.href = "login.html";  // redirect to login
}


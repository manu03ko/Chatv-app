const saltRounds = 10;

// Register
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hash = await bcrypt.hash(password, saltRounds);
  try {
    const user = new User({ username, password: hash });
    await user.save();
    res.json({ status: "ok" });
  } catch (err) {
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

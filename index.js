const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json()); //Middleware

const users = [];

app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10); //salt rounds

  users.push({ username, password: hashedPassword });
  console.log(users);

  res.status(201).json({ msg: "User created successfully", details: users });
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find((usr) => usr.username === username);
  if (!user) {
    return res.status(400).json({ msg: "User does not exists" });
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(400).json({ msg: "Invalid username or password" });
  }

  res.status(201).json({ msg: `Welcome! ${username}`, details: user });
});

const PORT = 6000;
app.listen(PORT, () => {
  console.log(`Server is up and running on port ${PORT}`);
});

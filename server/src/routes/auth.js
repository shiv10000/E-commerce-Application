import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { authRequired } from "../util/authRequired.js";

const router = express.Router();

function toPublicUser(user) {
  const { _id, name, email, phone, address, createdAt, updatedAt } = user;
  return { id: _id.toString(), name, email, phone, address, createdAt, updatedAt };
}

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Missing fields" });
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already in use" });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash, phone, address });
    const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET || "dev_secret", { expiresIn: "7d" });
    res.status(201).json({ token, user: toPublicUser(user) });
  } catch (e) {
    res.status(500).json({ message: "Signup failed" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET || "dev_secret", { expiresIn: "7d" });
    res.json({ token, user: toPublicUser(user) });
  } catch (e) {
    res.status(500).json({ message: "Login failed" });
  }
});

router.get("/me", authRequired, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "Not found" });
  res.json({ user: toPublicUser(user) });
});

export default router;



import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const normalizeSkillName = (name) => String(name || "").trim();

const normalizeLevel = (level) => {
  const numberLevel = Number(level);
  if (Number.isNaN(numberLevel)) return 1;
  if (numberLevel < 1) return 1;
  if (numberLevel > 5) return 5;
  return Math.round(numberLevel);
};

const upsertSkill = (user, skill) => {
  const name = normalizeSkillName(skill.name);
  if (!name) return;

  const level = normalizeLevel(skill.level);
  const existing = user.skills.find((s) => s.name.toLowerCase() === name.toLowerCase());

  if (existing) {
    existing.level = level;
    existing.name = name;
  } else {
    user.skills.push({ name, level });
  }
};

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    let user = await User.findOne({ email: email.toLowerCase().trim() });
    if (user) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    user = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      skills: [],
      targetRole: "",
      location: "India"
    });

    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "24h" });
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: "Signup failed" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || "").toLowerCase().trim() });
    if (!user) return res.status(400).json({ message: "Invalid Credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "24h" });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
});

router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Profile fetch failed" });
  }
});

router.post("/add-skill", authMiddleware, async (req, res) => {
  try {
    const { name, level } = req.body;
    const cleanName = normalizeSkillName(name);

    if (!cleanName) {
      return res.status(400).json({ message: "Skill name is required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    upsertSkill(user, { name: cleanName, level });
    await user.save();

    res.json({ message: "Skill saved successfully", skills: user.skills });
  } catch (err) {
    res.status(500).json({ message: "Add skill failed" });
  }
});

router.post("/add-skills-bulk", authMiddleware, async (req, res) => {
  try {
    const { skills } = req.body;
    if (!Array.isArray(skills) || skills.length === 0) {
      return res.status(400).json({ message: "Skills array is required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    skills.forEach((skill) => upsertSkill(user, skill));
    await user.save();

    res.json({ message: "Resume skills added successfully", skills: user.skills });
  } catch (err) {
    res.status(500).json({ message: "Bulk skill update failed" });
  }
});

router.delete("/delete-skill/:skillName", authMiddleware, async (req, res) => {
  try {
    const skillName = decodeURIComponent(req.params.skillName || "");
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.skills = user.skills.filter((s) => s.name.toLowerCase() !== skillName.toLowerCase());
    await user.save();

    res.json({ message: "Skill removed successfully", skills: user.skills });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

router.post("/update-role", authMiddleware, async (req, res) => {
  try {
    const { targetRole, location } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (targetRole) user.targetRole = String(targetRole).trim();
    if (location) user.location = String(location).trim();

    await user.save();
    res.json({ message: "Target role updated", targetRole: user.targetRole, location: user.location });
  } catch (err) {
    res.status(500).json({ message: "Role update failed" });
  }
});

export default router;

import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// 1. REGISTER
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = new User({ name, email, password });
    await user.save();
    res.status(201).json({ message: "User created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. LOGIN (This fixes your current SyntaxError)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token, user: { id: user._id, name: user.name } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. ADD SKILL
export const addSkill = async (req, res) => {
  try {
    const { name, level } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const skillIndex = user.skills.findIndex(s => s.name.toLowerCase() === name.toLowerCase());
    if (skillIndex > -1) {
      user.skills[skillIndex].level = level;
    } else {
      user.skills.push({ name, level });
    }

    await user.save();
    res.json({ message: "Skill updated", skills: user.skills });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. GET PROFILE
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5. DELETE SKILL
export const deleteSkill = async (req, res) => {
  try {
    const { skillName } = req.params;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.skills = user.skills.filter(s => s.name.toLowerCase() !== skillName.toLowerCase());
    await user.save();
    res.json({ message: "Skill deleted", skills: user.skills });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
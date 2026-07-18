// backend/seed.js
import mongoose from "mongoose";
import Role from "./models/Role.js";
import dotenv from "dotenv";
dotenv.config();

const roles = [
  {
    roleName: "Software Developer",
    skills: [
      { name: "Java", requiredLevel: 5, weight: 5 },
      { name: "Python", requiredLevel: 4, weight: 4 },
      { name: "C++", requiredLevel: 4, weight: 4 },
      { name: "JavaScript", requiredLevel: 4, weight: 4 },
      { name: "C#", requiredLevel: 3, weight: 3 },
      { name: "Go", requiredLevel: 3, weight: 3 },
      { name: "Rust", requiredLevel: 2, weight: 4 },
      { name: "TypeScript", requiredLevel: 4, weight: 4 }
    ]
  },
  {
    roleName: "Data Analyst",
    skills: [
      { name: "SQL", requiredLevel: 5, weight: 5 },
      { name: "Python", requiredLevel: 5, weight: 5 },
      { name: "R", requiredLevel: 4, weight: 4 },
      { name: "Excel (VBA)", requiredLevel: 4, weight: 3 },
      { name: "SAS", requiredLevel: 3, weight: 2 },
      { name: "Julia", requiredLevel: 2, weight: 2 }
    ]
  },
  {
    roleName: "Machine Learning Engineer",
    skills: [
      { name: "Python", requiredLevel: 5, weight: 5 },
      { name: "R", requiredLevel: 4, weight: 4 },
      { name: "C++", requiredLevel: 4, weight: 4 },
      { name: "Java", requiredLevel: 3, weight: 3 },
      { name: "Julia", requiredLevel: 3, weight: 3 },
      { name: "Scala", requiredLevel: 3, weight: 4 }
    ]
  },
  {
    roleName: "Cybersecurity Analyst",
    skills: [
      { name: "Python", requiredLevel: 4, weight: 4 },
      { name: "Bash", requiredLevel: 5, weight: 5 },
      { name: "C", requiredLevel: 4, weight: 4 },
      { name: "C++", requiredLevel: 3, weight: 3 },
      { name: "JavaScript", requiredLevel: 3, weight: 3 },
      { name: "PowerShell", requiredLevel: 4, weight: 4 },
      { name: "Assembly", requiredLevel: 2, weight: 5 }
    ]
  },
  {
    roleName: "Web Developer",
    skills: [
      { name: "HTML", requiredLevel: 5, weight: 5 },
      { name: "CSS", requiredLevel: 5, weight: 5 },
      { name: "JavaScript", requiredLevel: 5, weight: 5 },
      { name: "TypeScript", requiredLevel: 4, weight: 4 },
      { name: "Python", requiredLevel: 3, weight: 3 },
      { name: "PHP", requiredLevel: 3, weight: 3 },
      { name: "SQL", requiredLevel: 4, weight: 4 },
      { name: "Ruby", requiredLevel: 3, weight: 3 },
      { name: "Go", requiredLevel: 2, weight: 3 }
    ]
  },
  {
    roleName: "Cloud Engineer",
    skills: [
      { name: "Python", requiredLevel: 4, weight: 4 },
      { name: "Bash", requiredLevel: 4, weight: 4 },
      { name: "Go", requiredLevel: 3, weight: 4 },
      { name: "YAML", requiredLevel: 5, weight: 5 },
      { name: "JSON", requiredLevel: 5, weight: 5 },
      { name: "PowerShell", requiredLevel: 3, weight: 3 },
      { name: "Java", requiredLevel: 3, weight: 3 },
      { name: "HCL", requiredLevel: 4, weight: 5 }
    ]
  },
  {
    roleName: "DevOps Engineer",
    skills: [
      { name: "Python", requiredLevel: 4, weight: 4 },
      { name: "Bash", requiredLevel: 5, weight: 5 },
      { name: "Go", requiredLevel: 4, weight: 4 },
      { name: "YAML", requiredLevel: 5, weight: 5 },
      { name: "Groovy", requiredLevel: 3, weight: 3 },
      { name: "Ruby", requiredLevel: 3, weight: 3 },
      { name: "PowerShell", requiredLevel: 3, weight: 3 }
    ]
  },
  {
    roleName: "Mobile App Developer",
    skills: [
      { name: "Kotlin", requiredLevel: 5, weight: 5 },
      { name: "Swift", requiredLevel: 5, weight: 5 },
      { name: "Java", requiredLevel: 4, weight: 4 },
      { name: "Dart", requiredLevel: 4, weight: 4 },
      { name: "JavaScript", requiredLevel: 4, weight: 4 },
      { name: "TypeScript", requiredLevel: 4, weight: 4 },
      { name: "C#", requiredLevel: 3, weight: 3 },
      { name: "Objective-C", requiredLevel: 3, weight: 3 }
    ]
  },
  {
    roleName: "Game Developer",
    skills: [
      { name: "C++", requiredLevel: 5, weight: 5 },
      { name: "C#", requiredLevel: 5, weight: 5 },
      { name: "JavaScript", requiredLevel: 3, weight: 3 },
      { name: "Python", requiredLevel: 3, weight: 3 },
      { name: "Lua", requiredLevel: 4, weight: 3 },
      { name: "GLSL", requiredLevel: 3, weight: 4 },
      { name: "HLSL", requiredLevel: 3, weight: 4 }
    ]
  },
  {
    roleName: "Database Administrator",
    skills: [
      { name: "SQL", requiredLevel: 5, weight: 5 },
      { name: "PL/SQL", requiredLevel: 5, weight: 5 },
      { name: "T-SQL", requiredLevel: 5, weight: 5 },
      { name: "Python", requiredLevel: 3, weight: 3 },
      { name: "Bash", requiredLevel: 4, weight: 4 },
      { name: "PowerShell", requiredLevel: 4, weight: 4 }
    ]
  },
  {
    roleName: "AI Specialist",
    skills: [
      { name: "Python", requiredLevel: 5, weight: 5 },
      { name: "R", requiredLevel: 4, weight: 4 },
      { name: "C++", requiredLevel: 4, weight: 4 },
      { name: "Java", requiredLevel: 3, weight: 3 },
      { name: "Julia", requiredLevel: 4, weight: 4 },
      { name: "Scala", requiredLevel: 3, weight: 3 },
      { name: "MATLAB", requiredLevel: 4, weight: 3 }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for advanced seeding...");
    await Role.deleteMany({});
    await Role.insertMany(roles);
    console.log("✅ Advanced Roles and Languages Seeded Successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding Error:", err);
    process.exit(1);
  }
};

seedDB();
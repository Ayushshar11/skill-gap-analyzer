import User from "../models/User.js";
import { getDocsLinks, getPrimaryDocLink } from "../utils/docsLinks.js";

const careerData = {
  "Full-Stack Developer": [
    { name: "HTML/CSS", priority: "High", required: 5 },
    { name: "JavaScript", priority: "High", required: 5 },
    { name: "React", priority: "High", required: 5 },
    { name: "Node.js", priority: "High", required: 4 },
    { name: "Express", priority: "High", required: 4 },
    { name: "MongoDB", priority: "High", required: 4 },
    { name: "REST APIs", priority: "Medium", required: 4 }
  ],
  "Full Stack Developer": [
    { name: "HTML/CSS", priority: "High", required: 5 },
    { name: "JavaScript", priority: "High", required: 5 },
    { name: "React", priority: "High", required: 5 },
    { name: "Node.js", priority: "High", required: 4 },
    { name: "Express", priority: "High", required: 4 },
    { name: "MongoDB", priority: "High", required: 4 },
    { name: "REST APIs", priority: "Medium", required: 4 }
  ],
  "AI/ML Specialist": [
    { name: "Python", priority: "High", required: 5 },
    { name: "Machine Learning", priority: "High", required: 5 },
    { name: "Deep Learning", priority: "High", required: 4 },
    { name: "TensorFlow", priority: "Medium", required: 4 },
    { name: "PyTorch", priority: "Medium", required: 4 },
    { name: "Pandas/NumPy", priority: "High", required: 4 },
    { name: "SQL", priority: "Medium", required: 3 }
  ],
  "Cloud Architect": [
    { name: "Azure/AWS/GCP", priority: "High", required: 5 },
    { name: "Docker", priority: "High", required: 4 },
    { name: "Kubernetes", priority: "High", required: 4 },
    { name: "Microservices", priority: "High", required: 4 },
    { name: "Terraform", priority: "Medium", required: 4 },
    { name: "Security Compliance", priority: "Medium", required: 3 }
  ],
  "Security Engineer": [
    { name: "Networking (TCP/IP)", priority: "High", required: 5 },
    { name: "Linux Administration", priority: "High", required: 4 },
    { name: "Python", priority: "Medium", required: 4 },
    { name: "C Language", priority: "Medium", required: 3 },
    { name: "Ethical Hacking Tools", priority: "High", required: 4 },
    { name: "Security Compliance", priority: "High", required: 4 }
  ],
  "Data Engineer": [
    { name: "SQL", priority: "High", required: 5 },
    { name: "Python", priority: "High", required: 4 },
    { name: "ETL Pipelines", priority: "High", required: 4 },
    { name: "PostgreSQL", priority: "Medium", required: 4 },
    { name: "MongoDB", priority: "Medium", required: 3 },
    { name: "AWS/GCP", priority: "Medium", required: 3 }
  ],
  "Mobile Developer": [
    { name: "React Native", priority: "High", required: 4 },
    { name: "JavaScript", priority: "High", required: 4 },
    { name: "Firebase", priority: "Medium", required: 4 },
    { name: "Kotlin", priority: "Medium", required: 3 },
    { name: "Swift", priority: "Medium", required: 3 },
    { name: "APIs", priority: "High", required: 4 }
  ],
  "UI/UX Designer": [
    { name: "Figma", priority: "High", required: 5 },
    { name: "User Research", priority: "High", required: 4 },
    { name: "Prototyping", priority: "High", required: 4 },
    { name: "Responsive Design", priority: "High", required: 4 },
    { name: "HTML/CSS", priority: "Medium", required: 3 }
  ],
  "DevOps Engineer": [
    { name: "Linux Administration", priority: "High", required: 5 },
    { name: "Docker", priority: "High", required: 5 },
    { name: "Kubernetes", priority: "High", required: 5 },
    { name: "AWS/GCP", priority: "High", required: 4 },
    { name: "Bash Scripting", priority: "Medium", required: 4 },
    { name: "Terraform", priority: "Medium", required: 4 }
  ],
  "Data Scientist": [
    { name: "Python", priority: "High", required: 5 },
    { name: "SQL", priority: "High", required: 5 },
    { name: "Statistics", priority: "High", required: 4 },
    { name: "Machine Learning", priority: "High", required: 4 },
    { name: "Pandas/NumPy", priority: "High", required: 5 },
    { name: "TensorFlow", priority: "Medium", required: 3 }
  ],
  "Embedded Systems Engineer": [
    { name: "C/C++", priority: "High", required: 5 },
    { name: "Embedded C", priority: "High", required: 5 },
    { name: "Microcontrollers", priority: "High", required: 5 },
    { name: "RTOS", priority: "High", required: 4 },
    { name: "Electronics/Hardware", priority: "Medium", required: 4 }
  ],
  "Web3 Developer": [
    { name: "Solidity", priority: "High", required: 5 },
    { name: "JavaScript", priority: "High", required: 4 },
    { name: "Web3.js", priority: "High", required: 4 },
    { name: "Smart Contracts", priority: "High", required: 4 },
    { name: "Cryptography", priority: "Medium", required: 3 },
    { name: "React", priority: "Medium", required: 3 }
  ]
};

const aliases = {
  "Full Stack Developer": "Full-Stack Developer",
  "AI/ML Engineer": "AI/ML Specialist",
  "Cloud Solutions Architect": "Cloud Architect",
  "Cyber Security Analyst": "Security Engineer",
  "Backend Architect": "Full-Stack Developer",
  "Frontend Engineer": "Full-Stack Developer",
  "Mobile App Developer": "Mobile Developer",
  "Blockchain Developer": "Web3 Developer"
};

const normalizeSkill = (value = "") => value.toLowerCase().replace(/[^a-z0-9]/g, "");

const getCurrentLevel = (userSkills, requiredSkillName) => {
  const required = normalizeSkill(requiredSkillName);
  const found = userSkills.find((skill) => {
    const current = normalizeSkill(skill.name);
    return current === required || current.includes(required) || required.includes(current);
  });

  if (!found) return 0;
  const level = Number(found.level);
  if (Number.isNaN(level)) return 0;
  if (level < 0) return 0;
  if (level > 5) return 5;
  return Math.round(level);
};

const getLearningPlan = (current, required, skillName) => {
  const gap = Math.max(Number(required) - Number(current), 0);
  if (gap === 0) return `You already meet the expected level for ${skillName}. Keep revising and build projects.`;
  if (gap >= 4) return `Start ${skillName} from basics, complete official documentation topics, then build 2 small projects.`;
  if (gap >= 2) return `Strengthen intermediate ${skillName} concepts and build one role-based project.`;
  return `Revise advanced ${skillName} topics and practice interview-level tasks.`;
};

export const analyze = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const requestedRole = req.body.targetRole || user.targetRole || "Full-Stack Developer";
    const roleKey = careerData[requestedRole] ? requestedRole : aliases[requestedRole] || "Full-Stack Developer";
    const roleSkills = careerData[roleKey];

    const roadmap = roleSkills.map((reqSkill) => {
      const current = getCurrentLevel(user.skills || [], reqSkill.name);
      const gap = Math.max(Number(reqSkill.required) - Number(current), 0);
      const docsLinks = getDocsLinks(reqSkill.name);

      return {
        ...reqSkill,
        current,
        gap,
        status: gap === 0 ? "Completed" : gap <= 1 ? "Almost Ready" : "Needs Improvement",
        learningPlan: getLearningPlan(current, reqSkill.required, reqSkill.name),
        documentationLinks: docsLinks,
        link: getPrimaryDocLink(reqSkill.name)
      };
    });

    res.json({ targetRole: roleKey, roadmap });
  } catch (err) {
    res.status(500).json({ message: "Server error during analysis" });
  }
};

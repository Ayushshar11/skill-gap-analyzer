import pdfParse from "pdf-parse";
import { callGemini } from "../utils/gemini.js";

const knownSkills = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Redux", "Node.js", "Express", "MongoDB", "SQL",
  "MySQL", "PostgreSQL", "Python", "Java", "C", "C++", "Docker", "Kubernetes", "AWS", "Azure", "GCP",
  "Git", "GitHub", "REST APIs", "GraphQL", "Firebase", "Tailwind", "Bootstrap", "Django", "Spring Boot",
  "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Pandas", "NumPy", "Figma"
];

const fallbackExtractSkills = (text) => {
  const lowerText = text.toLowerCase();
  const skills = knownSkills
    .filter((skill) => lowerText.includes(skill.toLowerCase()))
    .map((skill) => ({ name: skill, level: 3 }));

  return skills.slice(0, 20);
};

const normalizeGeminiSkills = (data) => {
  const rawSkills = Array.isArray(data?.skills) ? data.skills : [];
  return rawSkills
    .map((skill) => {
      const name = String(skill.name || skill.skill || "").trim();
      const level = Number(skill.level || skill.proficiency || 3);
      return {
        name,
        level: Number.isNaN(level) ? 3 : Math.min(Math.max(Math.round(level), 1), 5)
      };
    })
    .filter((skill) => skill.name)
    .slice(0, 30);
};

export const parseResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a PDF resume." });
    }

    const parsedPdf = await pdfParse(req.file.buffer);
    const resumeText = parsedPdf.text || "";

    if (!resumeText.trim()) {
      return res.status(400).json({ message: "Could not extract text from this PDF." });
    }

    const prompt = `
Extract technical skills from this resume and estimate proficiency level from 1 to 5.
Return only valid JSON in this exact format:
{
  "skills": [
    { "name": "React", "level": 3 }
  ]
}
Rules:
- Include only technical skills.
- Level 1 = beginner, 2 = basic, 3 = intermediate, 4 = advanced, 5 = expert.
- Do not add explanation.

Resume text:
${resumeText.slice(0, 12000)}
`;

    try {
      const geminiData = await callGemini(prompt);
      const skills = normalizeGeminiSkills(geminiData);

      return res.json({
        message: "Resume parsed successfully using Gemini AI.",
        source: "gemini",
        skills,
        extractedTextLength: resumeText.length
      });
    } catch (aiError) {
      const fallbackSkills = fallbackExtractSkills(resumeText);
      return res.status(aiError.code === "GEMINI_KEY_MISSING" ? 200 : 206).json({
        message: aiError.code === "GEMINI_KEY_MISSING"
          ? "Gemini API key missing. Basic resume skill extraction was used instead."
          : "Gemini could not parse the resume. Basic resume skill extraction was used instead.",
        source: "fallback",
        skills: fallbackSkills,
        extractedTextLength: resumeText.length
      });
    }
  } catch (err) {
    res.status(500).json({ message: "Resume parsing failed" });
  }
};

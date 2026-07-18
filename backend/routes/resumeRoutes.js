import express from "express";
import multer from "multer";
import authMiddleware from "../middleware/authMiddleware.js";
import { parseResume } from "../controllers/resumeController.js";

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDF files are allowed"));
    }
    cb(null, true);
  }
});

router.post("/parse", authMiddleware, upload.single("resume"), parseResume);

export default router;

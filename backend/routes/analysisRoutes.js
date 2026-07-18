import express from "express";
import { analyze } from "../controllers/analysisController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// This matches POST http://localhost:5000/api/analyze/
router.post("/", auth, analyze); 

export default router;
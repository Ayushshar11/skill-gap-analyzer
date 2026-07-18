import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getJobs } from "../controllers/jobController.js";

const router = express.Router();

router.get("/", authMiddleware, getJobs);
router.post("/", authMiddleware, getJobs);

export default router;

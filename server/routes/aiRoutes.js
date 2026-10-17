import express from "express";
import {
  getCompatibility,
  getBudgetAdvice,
  getSafetyChecklist,
} from "../controllers/aiController.js";

const router = express.Router();

router.post("/compatibility", getCompatibility);
router.get("/budget-advice", getBudgetAdvice);
router.get("/safety-checklist", getSafetyChecklist);

export default router;
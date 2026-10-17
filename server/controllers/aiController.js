import {
  calculateLocalCompatibility,
  generateAreaBudgetAdvice,
  generateRelocationSafetyChecklist,
} from "../services/aiService.js";

export async function getCompatibility(req, res) {
  try {
    const { userA, userB } = req.body;
    if (!userA || !userB) {
      return res.status(400).json({ error: "userA and userB are required" });
    }
    res.json(calculateLocalCompatibility(userA, userB));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getBudgetAdvice(req, res) {
  try {
    const { budget, college } = req.query;
    res.json(generateAreaBudgetAdvice(budget, college));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function getSafetyChecklist(req, res) {
  try {
    const { gender, area } = req.query;
    res.json(generateRelocationSafetyChecklist(gender, area));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
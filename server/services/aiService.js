export function calculateLocalCompatibility(userA = {}, userB = {}) {
  const factors = [
    { key: "sleepSchedule", weight: 20 },
    { key: "cleanliness", weight: 25 },
    { key: "smoking", weight: 15 },
    { key: "foodPreference", weight: 15 },
    { key: "noiseLevel", weight: 15 },
    { key: "guestPolicy", weight: 10 },
  ];

  let score = 0;
  const matches = [];
  const differences = [];

  for (const { key, weight } of factors) {
    const a = userA[key];
    const b = userB[key];
    if (a !== undefined && b !== undefined && String(a).toLowerCase() === String(b).toLowerCase()) {
      score += weight;
      matches.push(key);
    } else {
      differences.push(key);
    }
  }

  const budgetA = Number(userA.budget);
  const budgetB = Number(userB.budget);
  let budgetNote = "Budget not provided";
  if (budgetA && budgetB) {
    const diff = Math.abs(budgetA - budgetB) / Math.max(budgetA, budgetB);
    budgetNote = diff <= 0.2 ? "Budgets are close" : "Budgets differ noticeably";
  }

  return {
    score: Math.min(score, 100),
    level: score >= 75 ? "High" : score >= 50 ? "Medium" : "Low",
    matches,
    differences,
    budgetNote,
  };
}

export function generateAreaBudgetAdvice(budget, college) {
  const amount = Number(budget);
  if (!amount || amount <= 0) {
    throw new Error("A valid budget is required");
  }

  let tier, advice;
  if (amount < 5000) {
    tier = "Low";
    advice = "Look for shared rooms or PGs with 3+ sharing, a little further from campus.";
  } else if (amount < 10000) {
    tier = "Medium";
    advice = "Double-sharing rooms or a shared flat are realistic options near public transport.";
  } else {
    tier = "High";
    advice = "You can afford a private room or a 1BHK close to campus.";
  }

  return {
    college: college || "Not specified",
    budget: amount,
    tier,
    advice,
    tips: [
      "Ask whether electricity, water, and Wi-Fi are included in rent.",
      "Confirm the security deposit and refund terms in writing.",
      "Visit the place at night before deciding.",
    ],
  };
}

export function generateRelocationSafetyChecklist(gender, area) {
  const checklist = [
    "Verify the landlord's identity and get a written rental agreement.",
    "Check that main door and windows have working locks.",
    "Confirm street lighting and transport availability at night.",
    "Save local police, ambulance, and a trusted contact's numbers.",
    "Share your address and live location with family or a friend.",
    "Check for fire exits and working electrical wiring.",
  ];

  if (String(gender || "").toLowerCase() === "female") {
    checklist.push(
      "Prefer buildings with a security guard or CCTV at the entrance.",
      "Check whether the area is safe to walk in after dark."
    );
  }

  return { area: area || "Not specified", gender: gender || "Not specified", checklist };
}
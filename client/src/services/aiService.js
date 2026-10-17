/**
 * AI Matching Engine & Gemini API Service for FlatMate Greater Noida
 */

// Heuristic fallback compatibility calculation if live Gemini API is offline or key missing
export function calculateLocalCompatibility(userA, userB) {
  let score = 70; // baseline
  const reasons = [];
  const conflicts = [];

  const lA = userA.lifestyle || {};
  const lB = userB.lifestyle || {};

  // 1. Budget Match (Max 20 pts)
  const bA = userA.budget || 10000;
  const bB = userB.budget || 10000;
  const bDiff = Math.abs(bA - bB);
  let budgetMatch = 100;
  if (bDiff <= 1500) {
    score += 18;
    budgetMatch = 95;
    reasons.push(`Similar budget range (₹${bA.toLocaleString('en-IN')} vs ₹${bB.toLocaleString('en-IN')})`);
  } else if (bDiff <= 3000) {
    score += 10;
    budgetMatch = 78;
    reasons.push(`Manageable budget delta of ₹${bDiff}`);
  } else {
    score -= 10;
    budgetMatch = 55;
    conflicts.push(`Significant budget gap of ₹${bDiff.toLocaleString('en-IN')}`);
  }

  // 2. Sleep Schedule (Max 15 pts)
  let lifestyleMatch = 80;
  if (lA.sleepSchedule && lB.sleepSchedule) {
    if (lA.sleepSchedule === lB.sleepSchedule) {
      score += 12;
      lifestyleMatch += 10;
      reasons.push(`Matching sleep schedule: Both are ${lA.sleepSchedule}s`);
    } else {
      score -= 8;
      lifestyleMatch -= 15;
      conflicts.push(`Different sleep rhythms: One is an ${lA.sleepSchedule} while the other is a ${lB.sleepSchedule}`);
    }
  }

  // 3. Food Preference (Max 10 pts)
  if (lA.foodPreference && lB.foodPreference) {
    if (lA.foodPreference === lB.foodPreference) {
      score += 8;
      reasons.push(`Shared dietary preference (${lA.foodPreference})`);
    } else if (lA.foodPreference === 'Veg' && lB.foodPreference === 'Non-Veg') {
      conflicts.push(`Dietary mix: ${userA.name} is Veg, ${userB.name} is Non-Veg`);
    }
  }

  // 4. Smoking & Drinking Habits (Max 15 pts)
  let habitsMatch = 85;
  if (lA.smoking === 'No' && lB.smoking === 'No') {
    score += 10;
    habitsMatch += 10;
    reasons.push(`Both are non-smokers`);
  } else if (lA.smoking !== lB.smoking) {
    score -= 12;
    habitsMatch -= 20;
    conflicts.push(`Smoking preference mismatch`);
  }

  if (lA.drinking === lB.drinking) {
    score += 5;
    habitsMatch += 5;
  }

  // 5. Noise & Guests Tolerance (Max 10 pts)
  let personalityMatch = 82;
  if (lA.noisePreference === lB.noisePreference) {
    score += 8;
    personalityMatch += 10;
    reasons.push(`Matched noise environment preference (${lA.noisePreference})`);
  } else if (lA.noisePreference === 'Silent' && lB.noisePreference === 'Party Friendly') {
    score -= 10;
    personalityMatch -= 25;
    conflicts.push(`Potential friction: One prefers complete silence, the other is party-friendly`);
  }

  // 6. Cleanliness Rating (Max 10 pts)
  const cA = Number(lA.cleanliness || 4);
  const cB = Number(lB.cleanliness || 4);
  const cDiff = Math.abs(cA - cB);
  if (cDiff <= 1) {
    score += 7;
    reasons.push(`Compatible cleanliness standards (${cA}/5 vs ${cB}/5)`);
  } else {
    score -= 6;
    conflicts.push(`Difference in hygiene expectations (${cA}/5 vs ${cB}/5)`);
  }

  // 7. College / Work Proximity Match
  let locationMatch = 85;
  if (userA.organization && userB.organization && userA.organization === userB.organization) {
    score += 10;
    locationMatch = 98;
    reasons.push(`Both associated with ${userA.organization}`);
  }

  // Clamp final score between 40 and 98%
  const finalScore = Math.min(98, Math.max(42, Math.round(score)));

  let ratingStr = '★★★★☆ Good Match';
  if (finalScore >= 90) ratingStr = '★★★★★ Excellent Match';
  else if (finalScore >= 80) ratingStr = '★★★★☆ Great Compatibility';
  else if (finalScore >= 65) ratingStr = '★★★☆☆ Moderate Match';
  else ratingStr = '★★☆☆☆ Fair Match';

  return {
    overallScore: finalScore,
    breakdown: {
      budgetMatch: Math.min(100, Math.max(50, budgetMatch)),
      lifestyleMatch: Math.min(100, Math.max(45, lifestyleMatch)),
      locationMatch: Math.min(100, Math.max(55, locationMatch)),
      habitsMatch: Math.min(100, Math.max(40, habitsMatch)),
      personalityMatch: Math.min(100, Math.max(45, personalityMatch))
    },
    rating: ratingStr,
    reasons: reasons.length > 0 ? reasons : ['Compatible overall lifestyle profiles', 'Good regional budget overlap'],
    conflicts: conflicts.length > 0 ? conflicts : ['Minor adjustment on guest weekend frequency'],
    recommendation: finalScore >= 80
      ? 'Strongly Recommended! Both users share key daily habits and budget parameters in Greater Noida.'
      : 'Good candidate to chat with. Discuss noise rules and guest policies before finalizing.'
  };
}

export async function getAiCompatibilityScore(userA, userB, apiKey = '') {
  // If API key is provided, try calling Gemini 2.5/1.5 API endpoint
  if (apiKey && apiKey.trim().length > 10) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are FlatMate AI Compatibility Engine for Greater Noida. Analyze these 2 users and return JSON with overallScore (number 40-99), rating, breakdown (budgetMatch, lifestyleMatch, locationMatch, habitsMatch, personalityMatch), reasons (array of strings), conflicts (array of strings), recommendation (string).
User 1: ${JSON.stringify(userA)}
User 2: ${JSON.stringify(userB)}`
            }]
          }]
        })
      });
      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const cleanedJson = rawText.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanedJson);
      }
    } catch (e) {
      console.warn('Gemini API call fallback to local engine:', e);
    }
  }
  return calculateLocalCompatibility(userA, userB);
}

export function generateAreaBudgetAdvice(budget, collegeName) {
  const b = Number(budget) || 10000;

  if (b < 8000) {
    return {
      recommendedSectors: ['Delta 1 & 2', 'Pari Chowk Shared PGs', 'Knowledge Park II Shared Rooms'],
      avgRent: '₹6,000 - ₹7,800/month',
      commuteInfo: 'E-rickshaws available to Knowledge Park 2/3 metro stations for ₹15-20.',
      aiTip: 'Consider 3-sharing rooms or non-AC flatmates to stay comfortably within ₹8,000 budget in Delta sectors.'
    };
  } else if (b <= 12000) {
    return {
      recommendedSectors: ['Knowledge Park III', 'Alpha 1', 'Beta 1', 'Tech Zone 4'],
      avgRent: '₹8,500 - ₹11,500/month',
      commuteInfo: 'Direct walking distance or 5-min auto ride to Galgotias, Sharda, GNIOT, and GL Bajaj.',
      aiTip: 'Sweet spot for twin-sharing fully furnished flats with AC, WiFi, and power backup near campus.'
    };
  } else {
    return {
      recommendedSectors: ['Sector 150', 'Gaur City 2 (Tech Zone 4)', 'Jaypee Greens (Pari Chowk)', 'Omega 1'],
      avgRent: '₹12,500 - ₹18,000/month',
      commuteInfo: 'Gated luxury societies with swimming pool, clubhouse, and dedicated parking.',
      aiTip: 'Ideal for private 1BHK / master bedroom in high-rise luxury apartments with 24/7 security.'
    };
  }
}

export function generateRelocationSafetyChecklist(gender = 'Female', area = 'Knowledge Park III') {
  return [
    { title: 'Verified Rental Agreement', desc: 'Ensure owner issues a legal 11-month stamp paper agreement with clear deposit return clause.', mandatory: true },
    { title: 'Local Police Verification', desc: 'Mandatory Greater Noida tenant verification at nearest police station (Pari Chowk / KP station).', mandatory: true },
    { title: '24/7 Power Backup Check', desc: 'Greater Noida experiences occasional summer outages; verify DG set backup for study hours.', mandatory: true },
    { title: 'Water Filter & RO Status', desc: 'Groundwater TDS can be high; inspect building central RO or unit water purifier.', mandatory: false },
    { title: 'Aqua Line Metro Accessibility', desc: 'Check distance to Knowledge Park II or Pari Chowk Aqua Line Metro station.', mandatory: false },
    { title: 'Emergency Contact Save', desc: 'Save Greater Noida Police Helpline (112) and Women Safety Number (1090).', mandatory: true }
  ];
}

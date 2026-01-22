export const calculateDiscoveryResults = (answers) => {
  // 1. Initial Processing
  const score = {
    eligibility: 0,
    visaRisk: 0,
    scholarship: 0,
    roi: 0
  };

  // --- Logic Engine ---

  // Age & Gap Analysis
  const gradYear = parseInt(answers.gradYear);
  const currentYear = new Date().getFullYear();
  const gap = isNaN(gradYear) ? 10 : currentYear - gradYear;
  
  if (gap > 5 && answers.workExp === "None") {
    score.visaRisk += 30; // High risk gap
    score.eligibility -= 20;
  } else if (gap > 2 && answers.workExp === "None") {
    score.visaRisk += 10;
  }

  // Academic Strength
  if (answers.grades?.includes("Top 10") || answers.grades?.includes("Top 25")) {
    score.scholarship += 40;
    score.eligibility += 20;
  } else if (answers.grades?.includes("Below Average")) {
    score.scholarship -= 20;
    score.eligibility -= 10;
  }

  // Visa History
  if (answers.visaHistory && answers.visaHistory !== "Never") {
    score.visaRisk += 50; // Critical risk
    score.eligibility -= 30;
  }

  // Funding & Budget
  if (answers.funding === "Educational Loan" || answers.funding === "Family Savings") {
    score.visaRisk -= 10; // Positive indicator
  } else if (answers.funding === "Scholarship Required") {
    score.eligibility -= 10; // Harder path
  }

  // English
  if (answers.englishTest?.includes("No")) {
    score.eligibility -= 10; // Not ready yet
  }

  // --- Determinations ---

  // Eligibility Status
  let eligibilityStatus = "Eligible";
  if (score.eligibility < -15) eligibilityStatus = "Conditional";
  if (score.eligibility < -40) eligibilityStatus = "Low Probability";

  // Visa Risk Band
  let visaRiskBand = "Low";
  if (score.visaRisk > 20) visaRiskBand = "Medium";
  if (score.visaRisk > 40) visaRiskBand = "High";

  // Scholarship Probability
  let scholarshipProb = "Low";
  if (score.scholarship > 10) scholarshipProb = "Medium";
  if (score.scholarship > 30) scholarshipProb = "High";

  // ROI Score (Mock calculation based on career clarity)
  let roiScore = 70; // Base
  if (answers.careerGoal && answers.careerGoal.length > 3) roiScore += 10;
  if (answers.courseLevel === "Master's" || answers.courseLevel === "MBA") roiScore += 10;
  
  // Country Recommendations Logic
  const recommendedCountries = [];
  if (answers.budget?.includes("Under $15k")) {
    recommendedCountries.push("Germany (Public)", "France", "Italy");
  } else {
    recommendedCountries.push("United Kingdom", "USA", "Australia", "Canada");
  }

  // University Recommendations (Mock Logic)
  const recommendations = [
    {
      name: "University of Bristol",
      location: "UK",
      matchType: "Plan A (High Ranking)",
      tags: ["Russell Group", "High ROI"]
    },
    {
      name: "Arizona State University",
      location: "USA",
      matchType: "Plan A (Tech Focus)",
      tags: ["#1 Innovation", "STEM OPT"]
    },
    {
      name: "University of Wollongong",
      location: "Australia",
      matchType: "Plan B (Career Focused)",
      tags: ["Regional Benefits", "Industry Links"]
    },
    {
      name: "University of Greenwich",
      location: "UK",
      matchType: "Safety Option",
      tags: ["London Location", "Flexible Entry"]
    }
  ];

  return {
    eligibilityStatus,
    visaRiskBand,
    scholarshipProb,
    roiScore,
    policySensitivity: visaRiskBand === "High" ? "Critical" : "Stable",
    recommendedCountries,
    universityRecommendations: recommendations,
    profileSummary: {
      gapYears: gap,
      courseLevel: answers.courseLevel,
      budget: answers.budget
    }
  };
};
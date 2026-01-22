export const countries = [
  "India", "Nigeria", "China", "Pakistan", "Bangladesh", "Nepal", "Ghana", "Kenya", 
  "Vietnam", "Philippines", "Sri Lanka", "Turkey", "Brazil", "Colombia", "Mexico", 
  "United Kingdom", "United States", "Canada", "Australia", "Germany", "France", "Other"
];

export const jobRoles = [
  "Software Engineer", "Data Scientist", "Business Analyst", "Project Manager", 
  "Marketing Manager", "Accountant", "Nurse", "Doctor", "Engineer (Civil/Mech/Elec)", 
  "Teacher", "Designer", "Architect", "Researcher", "Student", "Other"
];

export const discoveryQuestions = [
  {
    id: "passport",
    text: "What is your country of citizenship?",
    description: "This determines basic visa eligibility and country-specific risks.",
    type: "dropdown",
    options: countries,
    placeholder: "Select your passport country"
  },
  {
    id: "age",
    text: "What is your current age?",
    description: "Age affects visa risk profiles and gap explanations.",
    type: "radio",
    options: ["Under 18", "18-21", "22-25", "26-30", "31-35", "35+"]
  },
  {
    id: "qualification",
    text: "What is your highest academic qualification?",
    description: "Used to map eligible course levels.",
    type: "radio",
    options: ["High School (Year 12)", "Diploma (1-2 years)", "Bachelor's Degree", "Master's Degree", "PhD"]
  },
  {
    id: "gradYear",
    text: "When did you complete this qualification?",
    description: "Calculates study gap automatically.",
    type: "dropdown",
    options: Array.from({ length: 15 }, (_, i) => (new Date().getFullYear() - i).toString()).concat(["Older than 15 years"])
  },
  {
    id: "grades",
    text: "What was your approximate grade/score?",
    description: "Determines scholarship eligibility.",
    type: "radio",
    options: ["Top 10% (First Class/Distinction)", "Top 25% (Second Upper)", "Average (Second Lower)", "Below Average (Pass)"]
  },
  {
    id: "englishTest",
    text: "Have you taken an English proficiency test?",
    description: "Required for most visa routes.",
    type: "radio",
    options: ["Yes (IELTS/PTE/TOEFL)", "No, planning to take it", "No, looking for waiver"]
  },
  {
    id: "englishScore",
    text: "If yes, what was your overall band/score equivalent?",
    description: "Skip if not taken.",
    type: "radio",
    options: ["Not Taken", "Below 6.0", "6.0", "6.5", "7.0", "7.5+"],
    condition: (answers) => answers.englishTest === "Yes (IELTS/PTE/TOEFL)"
  },
  {
    id: "destination",
    text: "Which destination are you most interested in?",
    description: "We will check your eligibility for this and others.",
    type: "radio",
    options: ["United Kingdom", "USA", "Australia", "Canada", "Europe (English Taught)", "Open to recommendations"]
  },
  {
    id: "courseLevel",
    text: "What level of study are you pursuing?",
    description: "Must show academic progression.",
    type: "radio",
    options: ["Bachelor's", "Master's", "MBA", "PhD/Research"]
  },
  {
    id: "intake",
    text: "When do you want to start?",
    description: "Checks deadline feasibility.",
    type: "radio",
    options: ["Immediate (Next 3 months)", "Next 6 months", "Next 12 months", "Future planning"]
  },
  {
    id: "budget",
    text: "What is your annual tuition budget range?",
    description: "Filters university options realistically.",
    type: "radio",
    options: ["Under $15k USD", "$15k - $25k USD", "$25k - $40k USD", "$40k+ USD"]
  },
  {
    id: "funding",
    text: "How will you fund your studies?",
    description: "Critical for financial compliance.",
    type: "radio",
    options: ["Family Savings", "Educational Loan", "Scholarship Required", "Government Sponsorship"]
  },
  {
    id: "marital",
    text: "What is your marital status?",
    description: "Affects dependent visa eligibility.",
    type: "radio",
    options: ["Single", "Married", "De Facto / Partner"]
  },
  {
    id: "dependents",
    text: "Do you plan to bring dependents (spouse/children)?",
    description: "Strictly regulated in UK/AU.",
    type: "radio",
    options: ["No", "Yes, immediately", "Yes, later"]
  },
  {
    id: "visaHistory",
    text: "Have you ever had a visa refusal for any country?",
    description: "Crucial for risk assessment.",
    type: "radio",
    options: ["Never", "Yes - Student Visa", "Yes - Visitor/Other Visa", "Yes - Multiple"]
  },
  {
    id: "workExp",
    text: "How many years of professional work experience do you have?",
    description: "Can justify study gaps or support MBA applications.",
    type: "radio",
    options: ["None", "Less than 1 year", "1-3 years", "3-5 years", "5+ years"]
  },
  {
    id: "currentRole",
    text: "What is your current or most recent job role?",
    description: "Maps to relevant course areas.",
    type: "text",
    placeholder: "e.g. Software Engineer"
  },
  {
    id: "careerGoal",
    text: "What is your target career outcome?",
    description: "Calculates ROI and course relevance.",
    type: "text",
    placeholder: "e.g. Senior Data Analyst"
  },
  {
    id: "locationPref",
    text: "Do you have a location preference within the country?",
    description: "Impacts cost of living and job market.",
    type: "radio",
    options: ["Major City (London/NY/Sydney)", "Regional/Lower Cost", "No Preference"]
  },
  {
    id: "priority",
    text: "What is your #1 priority?",
    description: "Helps rank recommendations.",
    type: "radio",
    options: ["University Ranking", "Total Cost/Budget", "Post-Study Work Rights", "Scholarship Availability"]
  }
];
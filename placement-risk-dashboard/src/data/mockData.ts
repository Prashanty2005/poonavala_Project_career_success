export interface Student {
  id: string;
  name: string;
  institute: string;
  course: string;
  cgpa: number;
  internship: string;
  riskScore: 'LOW' | 'MEDIUM' | 'HIGH';
  probabilities: { month: string; probability: number }[];
  shapValues: { factor: string; impact: number }[];
  aiSummary: string;
  actions: string[];
}

export const mockStudents: Student[] = [
  {
    id: "EDU-2024-88A9F",
    name: "Rahul Sharma",
    institute: "Tier-2 Management Inst",
    course: "MBA (Finance)",
    cgpa: 8.2,
    internship: "1x FinTech Startup",
    riskScore: "MEDIUM",
    probabilities: [
      { month: '3m', probability: 45 },
      { month: '6m', probability: 70 },
      { month: '12m', probability: 92 },
    ],
    shapValues: [
      { factor: 'Macro Market', impact: -10 },
      { factor: 'Institute Tier', impact: -15 },
      { factor: 'Internship', impact: 20 },
      { factor: 'CGPA', impact: 25 },
    ],
    aiSummary: "Medium risk due to macro headwinds.",
    actions: ["Target Tier-2 specialized recruiters"]
  },
  {
    id: "EDU-2024-11B2C",
    name: "Priya Patel",
    institute: "Tier-1 Engineering",
    course: "B.Tech (CS)",
    cgpa: 9.1,
    internship: "2x FAANG Intern",
    riskScore: "LOW",
    probabilities: [
      { month: '3m', probability: 88 },
      { month: '6m', probability: 98 },
      { month: '12m', probability: 99 },
    ],
    shapValues: [
      { factor: 'Macro Market', impact: 15 },
      { factor: 'Institute Tier', impact: 35 },
      { factor: 'Internship', impact: 40 },
      { factor: 'CGPA', impact: 30 },
    ],
    aiSummary: "Low risk due to exceptional internship history.",
    actions: ["Fast-track loan approval"]
  }
];

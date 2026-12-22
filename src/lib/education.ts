export interface EducationEntry {
  level: string;
  degree: string;
  field?: string;
  institution: string;
  location?: string;
  period?: string;
  note: string;
  /** Scholarship / grant / rank tied to this degree. (unused for now) */
  honour?: string;
  tags: string;
}

/** Most recent first. Source: bio in data.js (personalData) only. */
export const EDUCATION: EducationEntry[] = [
  {
    level: "Doctorate",
    degree: "PhD",
    field: "Computer Science",
    institution: "University of Córdoba",
    location: "Spain",
    note: "Completed under the Marie-Curie ESR Fellowship. Research spanning spiking neural networks, medical image analysis and generative AI.",
    tags: "SPIKING NEURAL NETWORKS / MEDICAL IMAGING / GENERATIVE AI",
  },
  {
    level: "Master's",
    degree: "M.E.",
    field: "Embedded Systems",
    institution: "BITS Pilani",
    location: "India",
    note: "Postgraduate degree in Embedded Systems.",
    tags: "EMBEDDED SYSTEMS",
  },
  {
    level: "Bachelor's",
    degree: "B.E.",
    field: "Electronics and Telecommunication",
    institution: "Yeshwantrao Chavan College of Engineering (YCCE)",
    location: "India",
    note: "Undergraduate degree in Electronics and Telecommunication.",
    tags: "ELECTRONICS / TELECOMMUNICATION",
  },
];

export const COLLABORATORS = [
  "IISc Bangalore",
  "University of Siena",
  "NTNU",
  "Oslo University Hospital",
  "Aarhus University",
] as const;

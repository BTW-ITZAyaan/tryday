export type CareerCategory =
  | "Business & Finance"
  | "Creative & Marketing"
  | "Technology & Engineering"
  | "Data & Analysis"
  | "People & Operations"
  | "Design & Media";

export interface Career {
  id: string;
  name: string;
  category: CareerCategory;
  description: string;
  shortDescription: string;
  image: string; // placeholder or actual image path
  icon: string; // lucide icon name for simple 3D shape reference
  color: string; // accent color for this career
  gradientFrom: string;
  gradientTo: string;
  link: string; // future career detail page
  // 3D object metadata for collage/gallery
  object3D: {
    type: "box" | "sphere" | "cylinder" | "torus" | "cone" | "custom";
    dimensions?: [number, number, number];
    color: string;
    emissive?: string;
    position?: [number, number, number];
    rotation?: [number, number, number];
  };
}

// All careers in one place - single source of truth
export const careers: Career[] = [
  // Launch careers (from the original page)
  {
    id: "finance",
    name: "Finance",
    category: "Business & Finance",
    description:
      "Analyze financial statements, build models, and help companies make data-driven decisions about investments, budgets, and growth.",
    shortDescription:
      "Find the billing mistake in a supplier invoice, then reconcile a small budget.",
    image: "/images/careers/finance.svg",
    icon: "coins",
    color: "#d4a843",
    gradientFrom: "#d4a843",
    gradientTo: "#f4d03f",
    link: "/careers/finance",
    object3D: {
      type: "cylinder",
      dimensions: [0.6, 1.2, 0.6],
      color: "#d4a843",
      emissive: "#d4a843",
      position: [0, 0.6, 0],
    },
  },
  {
    id: "marketing",
    name: "Marketing",
    category: "Creative & Marketing",
    description:
      "Craft campaigns, write copy, analyze markets, and build brands that resonate with real audiences.",
    shortDescription:
      "Read a product brief and write the first campaign idea for a real audience.",
    image: "/images/careers/marketing.svg",
    icon: "megaphone",
    color: "#e85d75",
    gradientFrom: "#e85d75",
    gradientTo: "#f06292",
    link: "/careers/marketing",
    object3D: {
      type: "cone",
      dimensions: [0.8, 1.5, 0.8],
      color: "#e85d75",
      emissive: "#e85d75",
      position: [0, 0.75, 0],
    },
  },
  {
    id: "coding",
    name: "Coding",
    category: "Technology & Engineering",
    description:
      "Write, review, and ship code. Debug real issues, build features, and collaborate with engineering teams.",
    shortDescription:
      "Fix a bug in a small program and explain what was wrong.",
    image: "/images/careers/coding.svg",
    icon: "code",
    color: "#2dd4bf",
    gradientFrom: "#2dd4bf",
    gradientTo: "#5eead4",
    link: "/careers/coding",
    object3D: {
      type: "box",
      dimensions: [1, 0.6, 1],
      color: "#2dd4bf",
      emissive: "#2dd4bf",
      position: [0, 0.3, 0],
    },
  },
  // Next careers (from the original page)
  {
    id: "auditing",
    name: "Auditing",
    category: "Business & Finance",
    description:
      "Examine financial records for accuracy and compliance. Ensure organizations follow regulations and standards.",
    shortDescription:
      "Review financial statements for discrepancies and verify internal controls.",
    image: "/images/careers/auditing.svg",
    icon: "file-check",
    color: "#b8860b",
    gradientFrom: "#b8860b",
    gradientTo: "#daa520",
    link: "/careers/auditing",
    object3D: {
      type: "box",
      dimensions: [0.8, 0.4, 1.2],
      color: "#b8860b",
      emissive: "#daa520",
      position: [0, 0.2, 0],
    },
  },
  {
    id: "operations",
    name: "Operations",
    category: "People & Operations",
    description:
      "Optimize processes, manage supply chains, and keep organizations running smoothly day to day.",
    shortDescription:
      "Map a workflow, find bottlenecks, and propose improvements for a small team.",
    image: "/images/careers/operations.svg",
    icon: "settings",
    color: "#8b5cf6",
    gradientFrom: "#8b5cf6",
    gradientTo: "#a78bfa",
    link: "/careers/operations",
    object3D: {
      type: "torus",
      dimensions: [0.6, 0.2, 0.2],
      color: "#8b5cf6",
      emissive: "#a78bfa",
      position: [0, 0.3, 0],
    },
  },
  {
    id: "hr",
    name: "Human Resources",
    category: "People & Operations",
    description:
      "Recruit talent, design employee experiences, and build cultures where people do their best work.",
    shortDescription:
      "Design an onboarding plan for a new hire and run a practice feedback session.",
    image: "/images/careers/hr.svg",
    icon: "users",
    color: "#ec4899",
    gradientFrom: "#ec4899",
    gradientTo: "#f472b6",
    link: "/careers/hr",
    object3D: {
      type: "sphere",
      dimensions: [0.7, 32, 32],
      color: "#ec4899",
      emissive: "#f472b6",
      position: [0, 0, 0],
    },
  },
  {
    id: "data-analysis",
    name: "Data Analysis",
    category: "Data & Analysis",
    description:
      "Turn messy data into clear insights. Build dashboards, run experiments, and guide decisions with evidence.",
    shortDescription:
      "Clean a dataset, find a trend, and present it as a one-page insight memo.",
    image: "/images/careers/data-analysis.svg",
    icon: "bar-chart-3",
    color: "#06b6d4",
    gradientFrom: "#06b6d4",
    gradientTo: "#67e8f9",
    link: "/careers/data-analysis",
    object3D: {
      type: "cylinder",
      dimensions: [0.5, 1.4, 0.5],
      color: "#06b6d4",
      emissive: "#67e8f9",
      position: [0, 0.7, 0],
    },
  },
  {
    id: "design",
    name: "Design",
    category: "Design & Media",
    description:
      "Create visual systems, design interfaces, and shape how products feel in people's hands.",
    shortDescription:
      "Redesign a confusing screen and explain your choices to a product manager.",
    image: "/images/careers/design.svg",
    icon: "palette",
    color: "#f97316",
    gradientFrom: "#f97316",
    gradientTo: "#fb923c",
    link: "/careers/design",
    object3D: {
      type: "custom",
      color: "#f97316",
      emissive: "#fb923c",
      position: [0, 0, 0],
    },
  },
  {
    id: "customer-support",
    name: "Customer Support",
    category: "People & Operations",
    description:
      "Solve problems, communicate clearly, and turn frustrated users into loyal advocates.",
    shortDescription:
      "Handle a tricky support ticket and write a help article so others don't hit it.",
    image: "/images/careers/customer-support.svg",
    icon: "headphones",
    color: "#10b981",
    gradientFrom: "#10b981",
    gradientTo: "#34d399",
    link: "/careers/customer-support",
    object3D: {
      type: "custom",
      color: "#10b981",
      emissive: "#34d399",
      position: [0, 0, 0],
    },
  },
];

// Categories for filters
export const careerCategories: CareerCategory[] = [
  "Business & Finance",
  "Creative & Marketing",
  "Technology & Engineering",
  "Data & Analysis",
  "People & Operations",
  "Design & Media",
];

// Helper functions
export function getCareerById(id: string): Career | undefined {
  return careers.find((c) => c.id === id);
}

export function getCareersByCategory(category: CareerCategory): Career[] {
  return careers.filter((c) => c.category === category);
}

export function searchCareers(query: string): Career[] {
  const lower = query.toLowerCase();
  return careers.filter(
    (c) =>
      c.name.toLowerCase().includes(lower) ||
      c.category.toLowerCase().includes(lower) ||
      c.shortDescription.toLowerCase().includes(lower)
  );
}
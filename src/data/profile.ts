export type Experience = {
  id: string;
  title: string;
  organization: string;
  period: string;
  year: number | null;
  category: string;
  statement: string;
  description: string;
  disciplines: string[];
  location?: string;
  result?: { value: string; label: string; detail: string };
};
export type Achievement = {
  id: string;
  title: string;
  shortTitle: string;
  year: number | null;
  result: string;
  detail: string;
  verificationUrl?: string | null;
  team?: string | null;
  teamNumber?: string | null;
  resultDetail?: string | null;
  scope?: string | null;
};
export type Opportunity = {
  targetRoles: string[];
  availability: string | null;
  status: string | null;
};
export type SkillGroup = {
  id: string;
  title: string;
  context: string;
  core: string[];
  additional: string[];
};

export const profile = {
  name: "Yubo Zhao",
  initials: "YZ",
  role: "1A Software Engineering",
  university: "University of Waterloo",
  location: "Waterloo, Ontario",
  introduction:
    "Building systems that perceive, reason, and interact with the world.",
  // Keep unknown links null. Email is an address without the mailto: prefix.
  socials: {
    github: "https://github.com/YuboZhao2008" as string | null,
    linkedin: "https://linkedin.com/in/yubozhao-ai" as string | null,
    email: "bowenzhao2020@gmail.com" as string | null,
    resume: "/resume.pdf" as string | null,
  },
  // Confirm status and availability before displaying a recruiting term or date.
  opportunity: {
    targetRoles: ["Software engineering", "AI / machine learning"],
    availability: null,
    status: null,
  } as Opportunity,
  education: {
    degree: "Bachelor of Software Engineering",
    graduation: 2031,
    status: "1A",
  },
  about:
    "I'm a Software Engineering student at the University of Waterloo, working across machine learning, robotics, and intelligent software.",
  philosophy:
    "I like building where models, sensors and user interfaces meet. Competitive AI, robotics (three straight FTC World Championship qualifications) and quantitative research taught me the same lesson: a system is only as good as how its parts hold up together in the real world.",
  experiences: [
    {
      id: "ioai",
      title: "Team Canada Member",
      organization: "International Olympiad in Artificial Intelligence",
      period: "2025",
      year: 2025,
      category: "COMPETITIVE ARTIFICIAL INTELLIGENCE",
      statement: "Selected to represent Team Canada at IOAI 2025.",
      description:
        "Prepared for IOAI through machine learning, deep learning, computer vision, NLP, and data preparation. Worked on AI problems involving experimental design, model optimization, and performance evaluation under competitive constraints.",
      disciplines: [
        "Machine learning",
        "Computer vision",
        "NLP",
        "Model optimization",
      ],
    },
    {
      id: "quant-internship",
      title: "Machine Learning / Quantitative Research Intern",
      organization: "Shaanxi Shun Yicheng Investment Management Co., Ltd.",
      period: "July – August 2025",
      year: 2025,
      location: "Xi'an, China",
      category: "ML / QUANTITATIVE RESEARCH",
      statement: "Examining the signal. Questioning the model.",
      description:
        "Worked on preprocessing, feature engineering, model evaluation, signal validation, and benchmarking for financial machine-learning workflows. Examined predictive modeling, risk analysis, and backtesting, with attention to leakage, generalization, and overfitting.",
      disciplines: [
        "Feature engineering",
        "Backtesting",
        "Signal validation",
        "Generalization",
      ],
    },
    {
      id: "ftc",
      title: "Robotics Team Member",
      organization: "FIRST Tech Challenge",
      period: "Three consecutive seasons",
      year: null,
      category: "INTERNATIONAL ROBOTICS",
      statement: "Three consecutive FTC World Championship qualifications.",
      result: {
        value: "3×",
        label: "WORLD CHAMPIONSHIP QUALIFIER",
        detail: "2024 World Championship finalist alliance · Hawk (Team 19836)",
      },
      description:
        "Worked with teammates across software, mechanical, electrical, and strategy on a competition robot for autonomous and driver-controlled operation. The team’s work involved sensor integration, autonomous-control logic, debugging, and iterative performance tuning for international competition.",
      disciplines: [
        "Autonomous control",
        "Sensor integration",
        "Performance tuning",
      ],
    },
  ] satisfies Experience[],
  achievements: [
    {
      id: "ioai",
      verificationUrl: null,
      team: null,
      teamNumber: null,
      resultDetail: null,
      scope: null,
      title: "International Olympiad in Artificial Intelligence",
      shortTitle: "IOAI",
      year: 2025,
      result: "TEAM CANADA",
      detail: "Team member",
    },
    {
      id: "can-ai",
      title: "CAN AI · Senior Division",
      shortTitle: "CAN AI",
      year: 2025,
      result: "Silver",
      detail: "Team YBA · team medal",
    },
    {
      id: "ftc",
      verificationUrl: null,
      team: null,
      teamNumber: null,
      resultDetail: "2024 World Championship finalist alliance · Hawk (Team 19836)",
      scope: null,
      title: "FTC World Championship",
      shortTitle: "FTC WORLD",
      year: null,
      result: "3×",
      detail: "Three consecutive World Championship qualifications",
    },
    {
      id: "vex-iq",
      title: "VEX IQ Robotics Skills",
      shortTitle: "VEX IQ",
      year: null,
      result: "1ST",
      detail: "1st Place · team result",
      resultDetail: "Middle School Division · Dallas · Grade 8",
    },
    {
      id: "euclid",
      verificationUrl: null,
      team: null,
      teamNumber: null,
      resultDetail: null,
      scope: null,
      title: "Euclid Mathematics Contest",
      shortTitle: "EUCLID",
      year: 2026,
      result: "86/100",
      detail: "Honour Roll",
    },
    {
      id: "csmc",
      verificationUrl: null,
      team: null,
      teamNumber: null,
      resultDetail: null,
      scope: null,
      title: "Canadian Senior Mathematics Contest",
      shortTitle: "CSMC",
      year: 2025,
      result: "48/60",
      detail: "Honour Roll",
    },
    {
      id: "sin",
      verificationUrl: null,
      team: null,
      teamNumber: null,
      resultDetail: null,
      scope: null,
      title: "Sir Isaac Newton Physics Contest",
      shortTitle: "SIN PHYSICS",
      year: null,
      result: "TOP 5%",
      detail: "Globally",
    },
  ] satisfies Achievement[],
  skillGroups: [
    {
      id: "core",
      title: "Core",
      context: "The programming foundations",
      core: ["Python", "C++", "Java"],
      additional: [
        "JavaScript",
        "SQL",
        "HTML/CSS",
        "Object-Oriented Programming",
        "Data Structures & Algorithms",
      ],
    },
    {
      id: "ml",
      title: "AI / ML",
      context: "From data to evaluation",
      core: ["PyTorch", "scikit-learn", "Vision Transformers"],
      additional: [
        "NumPy",
        "pandas",
        "Matplotlib",
        "CNNs",
        "ResNet",
        "YOLO",
        "Transfer learning",
        "Fine-tuning",
        "Cross-validation",
        "Feature engineering",
        "Precision / recall / F1",
        "ROC-AUC",
      ],
    },
    {
      id: "vision",
      title: "Vision & robotics",
      context: "Perception meets control",
      core: ["OpenCV", "MediaPipe", "Sensor integration"],
      additional: [
        "PID control",
        "IMU fundamentals",
        "Sensor-fusion fundamentals",
      ],
    },
    {
      id: "systems",
      title: "Systems / software",
      context: "Connecting the components",
      core: [
        "Ollama / local LLM integration",
        "Multimodal systems",
        "REST APIs",
      ],
      additional: [
        "TypeScript",
        "Next.js / React",
        "Speech recognition",
        "RAG fundamentals",
        "Git",
        "Linux",
        "GitHub",
      ],
    },
  ] satisfies SkillGroup[],
};

export interface SheetLink {
  readonly id: string;
  readonly label: string;
  readonly href: `#${string}`;
}

/** Every sheet on the page, in reading order. The title block counts these. */
export const sheets: readonly SheetLink[] = [
  { id: "home", label: "Gate run", href: "#home" },
  { id: "profile", label: "Profile", href: "#profile" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "problems", label: "Projects", href: "#problems" },
  { id: "appendix", label: "Appendix", href: "#appendix" },
  { id: "results", label: "Results", href: "#results" },
  { id: "materials", label: "Materials", href: "#materials" },
  { id: "contact", label: "Contact", href: "#contact" },
];

/** The sheets linked from the title-block navigation. */
export const navigation: readonly SheetLink[] = sheets.filter(
  (sheet) => !["home", "appendix"].includes(sheet.id),
);

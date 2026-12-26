// ============================================================
// EDIT THIS FILE to personalise your site. Leave "" if not ready.
// ============================================================
export const profile = {
  name: "Mano Sai Tej Yenugula",
  fullName: "Mano Sai Tej Yenugula",
  college: "CVR College of Engineering",

  email: "yenugulamanosai@gmail.com",
  github: "https://github.com/master345j",
  linkedin: "https://www.linkedin.com/in/mano-sai-yenugula-401a61326/",
  leetcode: "https://leetcode.com/u/manosaitej/",

  // Put your PDF in the /public folder, then set this to "resume.pdf"
  resumeUrl: "resume.pdf",

  // Optional form backend, e.g. a Formspree endpoint. Empty = open the visitor's email app.
  formEndpoint: "",
};

export interface Project {
  title: string;
  description: string;
  tags: string[];
  art: "compare" | "agri" | "vision" | "expense" | "earth" | "dsa";
  image: string; // screenshot path in /public, e.g. "agri.webp". Empty = concept art
  github: string;
  demo: string;
  note?: string;
}

export const projects: Project[] = [
  {
    title: "Vision Care AI",
    description:
      "A system for patients with paralysis and similar conditions. It maps each patient's calibrated gestures to their needs and helps alert caregivers, with the aim of reducing nurse workload.",
    tags: ["Python", "AI/ML", "Computer Vision", "Gesture Recognition", "React", "FastAPI", "OpenCV", "PostgreSQL"],
    art: "vision", image: "vision-care.webp", github: "https://github.com/master345j/vision_care", demo: "",
    note: "Not a certified medical device and not a replacement for nursing care.",
  },
  {
    title: "ShikshaSetu",
    description:
      "A learning support platform connecting Telangana government school students (Classes 1-10) with volunteers and senior peer mentors, with English, Telugu and Hindi support. Built at the CodeNyx 2026 36-hour hackathon.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Google OAuth", "Gemini AI"],
    art: "earth", image: "shikshasetu.svg", github: "https://github.com/m-sai-dinesh/codenyx2k26", demo: "",
  },
  {
    title: "AgriConnect",
    description:
      "A digital agriculture platform with role-based dashboards for farmers, transport providers, market dealers, experts and input shops, covering mandi prices, transport booking, weather alerts and crop disease detection.",
    tags: ["React", "TypeScript", "Express", "Prisma", "Gemini AI"],
    art: "agri", image: "agriconnect.webp", github: "https://github.com/sreekiran06/AgriConnect1.0", demo: "",
  },
  {
    title: "Super Service Aggregator",
    description:
      "A platform that compares products and services across multiple providers, helping users discover better prices, ratings, and delivery options.",
    tags: ["React", "JavaScript", "Firebase", "API Integration"],
    note: "In development.",
    art: "compare", image: "super-service.webp", github: "", demo: "",
  },
  {
    title: "EARTH",
    description:
      "A full-stack creator collaboration platform with portfolio management, project collaboration and AI-powered talent hiring.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "JWT / Firebase Auth"],
    art: "earth", image: "", github: "", demo: "",
  },
  {
    title: "Personal Expense Tracker",
    description:
      "A responsive application that allows users to record expenses, categorize spending, and analyze financial habits through interactive dashboards.",
    tags: ["HTML", "CSS", "JavaScript", "Database"],
    art: "expense", image: "", github: "", demo: "",
  },
];

// Add or remove skills freely.
export const skills: { group: string; items: string[] }[] = [
  { group: "Programming", items: ["Python", "C", "C++", "Java"] },
  { group: "Development", items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "FastAPI"] },
  { group: "Database", items: ["SQL", "MongoDB", "PostgreSQL", "Firebase"] },
  { group: "Core & tools", items: ["Data Structures and Algorithms", "OOP", "Problem Solving", "Git and GitHub", "VS Code"] },
  { group: "AI / ML", items: ["AI/ML Fundamentals", "Computer Vision", "OpenCV", "TensorFlow", "Scikit-learn"] },
];

// The "Participated in N hackathons" button counts the entries below.
// Put photos in public/hackathons/ and add their paths, e.g. "hackathons/technidhi-team.jpg".
// An empty path shows a "Photo coming soon" box.
export interface Hackathon { name: string; certificate: string; project: string; team: string }
export const hackathons: Hackathon[] = [
  { name: "CodeNyx 2K26", certificate: "hackathons/codenyx-certificate.webp", project: "", team: "" },
  { name: "Hack2skill - Google Developers", certificate: "", project: "", team: "" },
  { name: "Technidhi", certificate: "hackathons/technidhi-certificate.webp", project: "", team: "" },
  { name: "Vynedam Talent Hunt 2K26", certificate: "hackathons/vynedam-certificate.webp", project: "", team: "" },
  { name: "Bharatiya Antariksh Hackathon", certificate: "hackathons/antariksh-certificate.webp", project: "", team: "" },
  { name: "SIH 2K25", certificate: "", project: "", team: "" },
  { name: "SIH 2K26", certificate: "", project: "", team: "" },
  { name: "AgriAviskar", certificate: "", project: "", team: "" },
  { name: "HackIndia", certificate: "hackathons/hackindia-certificate.webp", project: "", team: "" },
  { name: "Adobe University Hackathon", certificate: "hackathons/adobe-certificate.webp", project: "", team: "" },
];

export const startups = [
  {
    name: "Vision Care",
    text: "A startup idea to help patients with paralysis and similar conditions express their needs through calibrated gestures, and to reduce the workload on nurses.",
    link: "https://github.com/master345j/vision_care",
  },
  {
    name: "AgriConnect",
    text: "A startup idea connecting farmers with buyers, transport providers, agricultural experts and suppliers on one platform.",
    link: "https://github.com/sreekiran06/AgriConnect1.0",
  },
];

// Put certificate images in public/certificates/. verifyUrl is optional.
export const certifications = [
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    date: "2 August 2025",
    image: "certificates/hackerrank-python-basic.webp",
    verifyUrl: "",
  },
];

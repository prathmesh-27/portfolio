import {
  Code2,
  Lightbulb,
  Palette,
  Rocket,
} from "../components/helper_components/icons";

import heroPanelTop from "../assets/art/hero-panel-top.jpg";
import heroPanelLeft from "../assets/art/hero-panel-left.jpg";
import heroPanelRight from "../assets/art/hero-panel-right.jpg";
import profilePhoto from "../assets/images/my_image.jpeg";
import medilinkImg from "../assets/projects/Medilink.png";
import surveilAiImg from "../assets/projects/SurveilAI.png";

const info = {
  name: "Prathmesh Vairale",
  shortName: "PRATHMESH",
  issueTag: "VOL. 01 — INDORE / HYDERABAD",
  mail: "prathmeshvairale17@gmail.com",
  about:
    "Computer Science graduate building full-stack web platforms and agentic AI systems — with a sketchbook never far from the keyboard.",
  resume:
    "https://drive.google.com/file/d/1bLbH5s6ioaJEbjevTqmWMkntHrE38YAt/view?usp=sharing",
};

const heroInfo = {
  greeting: "NAMASTE — PORTFOLIO EDITION",
  headlineLines: ["PRATHMESH", "VAIRALE", "FULL-STACK", "& AI/ML"],
  title: "Full-Stack Developer, AI/ML Explorer & Sketch Artist",
  subtitle: "Here is where clean engineering meets hand-inked visual craft.",
  connectLine: "Nice to e-connect!",
  bio: [
    "Building sharp, scalable web applications and agentic AI workflows with an illustrator's eye for composition.",
    `In my free time, I sketch and paint in oils — it’s how I think visually and reset between builds. You can find my sketches on <a href="https://www.pinterest.com/prathmeshvairale" target="_blank" rel="noreferrer" class="hover-underline-word"><span class="target-word">Pinterest</span></a>.`,
  ],
  contactText: "Start a Conversation",
  currentWork: "CareerPilot AI — Agentic Job Platform",
  currentStatus: "Architecting multi-agent FastAPI + React workflows",
  availability: "Open to AI/Full-Stack roles & select builds",
  artPanels: {
    top: heroPanelTop,
    left: heroPanelLeft,
    right: heroPanelRight,
  },
};

const tocItems = [
  {
    number: "01",
    title: "ABOUT ME",
    subtitle: "Background, creative philosophy & studio notes",
    target: "about",
  },
  {
    number: "02",
    title: "WHAT I DO",
    subtitle: "Process, skill ratings, focus areas & stack",
    target: "skills",
  },
  {
    number: "03",
    title: "MY WORK",
    subtitle: "Interactive Project Watch dial & full archive",
    target: "projects",
  },
  {
    number: "04",
    title: "CONTACT",
    subtitle: "Direct inbox, socials & collaboration",
    target: "contact",
  },
];

const aboutInfo = {
  intro:
    "I’m Prathmesh Vairale from Indore. I solve real-world problems by pairing disciplined software engineering with an artist's sense of craft.",
  introParagraphs: [
    {
      text: `My coding journey started in my first year at the <span class='highlight'>Institute of Engineering and Science, IPS Academy, Indore</span>. As a <span class='highlight'>B.Tech (CSE)</span> graduate, I love turning messy real-world workflows into crisp, reliable products.`,
    },
    {
      text: `Today my work centers on <span class='highlight'>Generative AI, Agentic AI & LLMs</span> alongside modern full-stack engineering — building tools that feel fast, intentional, and human.`,
    },
    {
      text: "Whether I’m structuring a RAG pipeline in Python or blocking out values on canvas with PO Red and Charcoal Ink, I care deeply about contrast, clarity, and zero fluff.",
    },
  ],
  values: [
    {
      title: "SYSTEMS THINKING",
      description:
        "Clean API contracts, modular architectures, and pragmatic tech choices that survive real traffic.",
    },
    {
      title: "CRAFT & CONTRAST",
      description:
        "Interfaces shouldn't look like boilerplate. Every grid line, typeface, and interaction is deliberate.",
    },
    {
      title: "LOCAL-FIRST AI",
      description:
        "Building practical LLM and RAG tooling with Gemini, Ollama, and FastAPI without unnecessary bloat.",
    },
  ],
  hobbiesTitle: "OFF THE CLOCK — STUDIO NOTES",
  hobbies: [
    "Hand-drawn sketching, anime frame studies & oil painting",
    "The quiet joy of gardening",
    "Retro Hindi classics on loop — Kishore Kumar while coding",
  ],
  studioPalette: [
    { name: "PO Red", hex: "#BE4032" },
    { name: "Ink Black", hex: "#0A0A0A" },
    { name: "Brilliant White", hex: "#FFFFFF" },
    { name: "Raw Umber", hex: "#3C3C3D" },
    { name: "GL Yellow", hex: "#D9A438" },
  ],
  nowSpinning: {
    artist: "Kishore Kumar",
    track: "Pal Pal Dil Ke Paas · Retro Vinyl Loop",
  },
  imageUrl: profilePhoto,
};

const techStack = [
  { name: "Python", icon: "devicon-python-plain", category: "Core" },
  { name: "React", icon: "devicon-react-original", category: "Frontend" },
  { name: "JavaScript", icon: "devicon-javascript-plain", category: "Frontend" },
  { name: "Tailwind", icon: "devicon-tailwindcss-plain", category: "Frontend" },
  { name: "Django", icon: "devicon-django-plain", category: "Backend" },
  { name: "Flask", icon: "devicon-flask-original", category: "Backend" },
  { name: "Node.js", icon: "devicon-nodejs-plain", category: "Backend" },
  { name: "Express", icon: "devicon-express-original", category: "Backend" },
  { name: "MongoDB", icon: "devicon-mongodb-plain", category: "Data" },
  { name: "NumPy", icon: "devicon-numpy-plain", category: "AI / Data" },
  { name: "Git", icon: "devicon-git-plain", category: "Workflow" },
  { name: "GitHub", icon: "devicon-github-original", category: "Workflow" },
];

const skillAndServicesData = {
  processSteps: [
    {
      number: "01",
      title: "CONCEPT",
      description:
        "Dissecting the problem, user flow, and data boundaries before writing a line of code.",
      icon: Lightbulb,
    },
    {
      number: "02",
      title: "DESIGN",
      description:
        "Sketching wireframes, typography grids, and crisp visual hierarchy on paper and screen.",
      icon: Palette,
    },
    {
      number: "03",
      title: "DEVELOP",
      description:
        "Engineering modular backends, AI pipelines, and responsive frontends built to scale.",
      icon: Code2,
    },
    {
      number: "04",
      title: "LAUNCH",
      description:
        "Testing edge cases, optimizing performance, deploying cleanly, and iterating with feedback.",
      icon: Rocket,
    },
  ],
  skillRatings: [
    { label: "PYTHON & AI/ML", score: 5, max: 5 },
    { label: "FULL-STACK WEB", score: 4, max: 5 },
    { label: "GENAI / RAG", score: 4, max: 5 },
    { label: "VISUAL CRAFT", score: 4, max: 5 },
  ],
  focusAreas: [
    {
      percent: 50,
      title: "FULL-STACK",
      description:
        "React, Django, FastAPI & REST platforms designed for clarity and speed.",
    },
    {
      percent: 35,
      title: "AI & AGENTS",
      description:
        "LLMs, RAG pipelines, computer vision & practical intelligent automation.",
    },
    {
      percent: 15,
      title: "VISUAL ART",
      description:
        "Editorial layouts, hand sketching, and oil-paint inspired color discipline.",
    },
  ],
  timeline: [
    {
      year: "2023",
      title: "FOUNDATIONS",
      detail: "Built full-stack Java Flight Ticket Management & core CS systems.",
    },
    {
      year: "2024",
      title: "COMPUTER VISION",
      detail: "Completed MP-FIITD CV track & shipped SurveilAI real-time detection.",
    },
    {
      year: "2025",
      title: "HEALTH & GENAI",
      detail: "Built Medi-Link platform, RAG Book Chatbot & Gemini SQL Query Writer.",
    },
    {
      year: "2026",
      title: "AGENTIC AI",
      detail: "Focusing on GenAI/LLMs & architecting CareerPilot AI platform.",
    },
  ],
  resumeEducation: [
    {
      period: "2021 – 2025",
      title: "B.Tech in Computer Science & Engineering",
      org: "IES, IPS Academy, Indore",
    },
    {
      period: "2024",
      title: "Computer Vision Builder Certification",
      org: "MP-FIITD — Applied Vision & ML",
    },
  ],
  resumeHighlights: [
    {
      period: "2026",
      title: "Generative AI, Agentic AI & Data Analytics",
      org: "Software Dev — Pharma & AI Systems",
    },
    {
      period: "2024 – 2026",
      title: "Independent Full-Stack & AI Builder",
      org: "CareerPilot AI, Medi-Link, SurveilAI",
    },
  ],
};

const socialprofils = {
  mail: "prathmeshvairale17@gmail.com",
  github: "https://github.com/prathmesh-27",
  linkedin: "https://www.linkedin.com/in/prathmesh-vairale",
  twitter: "https://twitter.com/PrathmVairale27",
  codepen: "https://codepen.io/prathmesh-vairale",
  kaggle: "https://www.kaggle.com/prathmeshvairale",
  pinterest: "https://www.pinterest.com/prathmeshvairale",
};

const dataportfolio = [
  {
    section: "Projects",
    items: [
      {
        id: "medi-link",
        index: "01",
        img: medilinkImg,
        glink: "https://github.com/prathmesh-27/Medilink",
        title: "Medi-Link",
        subtitle: "HEALTHCARE PLATFORM",
        description:
          "Comprehensive healthcare management system streamlining patient records, appointments, and clinical workflows for doctors, patients, and administrators.",
        ylink: "",
        duration: "JAN 2025 – APR 2025",
        technologies: ["Python", "Django", "SQLite", "Flask"],
      },
      {
        id: "surveilai",
        index: "02",
        img: surveilAiImg,
        glink: "https://github.com/prathmesh-27/SurveilAI",
        title: "SurveilAI",
        subtitle: "COMPUTER VISION SECURITY",
        description:
          "Real-time crime detection web application powered by AI and computer vision to monitor security feeds, detect anomalies, and alert authorities instantly.",
        ylink: "",
        duration: "AUG 2024 – NOV 2024",
        technologies: ["Python", "TensorFlow", "MongoDB", "Flask"],
      },
    ],
  },
];

const projectsOld = [
  {
    id: "careerpilot-ai",
    index: "03",
    title: "CareerPilot AI",
    subtitle: "AGENTIC JOB PLATFORM",
    duration: "2026 — IN PROGRESS",
    description:
      "Free-model-first, AI-powered job application tracking and career management platform powered by multi-agent FastAPI pipelines, React, and local/Gemini LLMs.",
    tags: ["React", "FastAPI", "Python", "Gemini / Ollama", "Agents"],
    glink: "https://github.com/prathmesh-27",
  },
  {
    id: "book-rag",
    index: "04",
    title: "Book Suggestion RAG",
    subtitle: "LOCAL LLM RECOMMENDER",
    duration: "2025",
    description:
      "Retrieval-Augmented Generation (RAG) book recommender using Ollama. Processes structured book metadata and generates tailored local-LLM recommendations.",
    tags: ["Python", "Pandas", "RAG", "Ollama"],
    glink: "https://github.com/prathmesh-27/Book_suggestion_using_RAG",
  },
  {
    id: "cinesense",
    index: "05",
    title: "CineSense",
    subtitle: "OTT MOVIE ENGINE",
    duration: "2024",
    description:
      "Flask-based OTT movie recommendation engine combining sentiment analysis and content-based cosine similarity for fast, personalized picks.",
    tags: ["Python", "Flask", "SQLite", "REST API", "NLP"],
    glink: "https://github.com/prathmesh-27/CineSense",
  },
  {
    id: "breast-cancer-ml",
    index: "06",
    title: "Breast Cancer Predictor",
    subtitle: "DIAGNOSTIC ML APP",
    duration: "2024",
    description:
      "Diagnostic machine learning web application predicting breast cancer risk from clinical feature measurements via a clean REST interface.",
    tags: ["Python", "Machine Learning", "REST API"],
    glink: "https://github.com/prathmesh-27/Breast_Cancer_Prediction",
  },
];

const topWatchProjects = [
  {
    id: dataportfolio[0].items[0].id,
    index: "01",
    title: dataportfolio[0].items[0].title,
    subtitle: dataportfolio[0].items[0].subtitle,
    duration: dataportfolio[0].items[0].duration,
    description: dataportfolio[0].items[0].description,
    technologies: dataportfolio[0].items[0].technologies,
    image: dataportfolio[0].items[0].img,
    href: dataportfolio[0].items[0].glink,
    status: "Shipped",
  },
  {
    id: dataportfolio[0].items[1].id,
    index: "02",
    title: dataportfolio[0].items[1].title,
    subtitle: dataportfolio[0].items[1].subtitle,
    duration: dataportfolio[0].items[1].duration,
    description: dataportfolio[0].items[1].description,
    technologies: dataportfolio[0].items[1].technologies,
    image: dataportfolio[0].items[1].img,
    href: dataportfolio[0].items[1].glink,
    status: "Shipped",
  },
  {
    id: projectsOld[0].id,
    index: "03",
    title: projectsOld[0].title,
    subtitle: projectsOld[0].subtitle,
    duration: projectsOld[0].duration,
    description: projectsOld[0].description,
    technologies: projectsOld[0].tags,
    icon: "AI",
    href: projectsOld[0].glink,
    status: "Active Build",
  },
  {
    id: projectsOld[1].id,
    index: "04",
    title: projectsOld[1].title,
    subtitle: projectsOld[1].subtitle,
    duration: projectsOld[1].duration,
    description: projectsOld[1].description,
    technologies: projectsOld[1].tags,
    icon: "RAG",
    href: projectsOld[1].glink,
    status: "Shipped",
  },
];

const archieveData = [
  {
    title: "Query Writer",
    category: "Project",
    date: "July 2025",
    description:
      "Transform natural language into clean SQL queries — and explain them — using Google Gemini + Django from any table schema.",
    glink: "https://github.com/prathmesh-27/Query-Writer",
  },
  {
    title: "Computer Vision Builder",
    category: "Course",
    date: "Jan – Mar 2024",
    description:
      "Hands-on certification by MP-FIITD covering foundational to intermediate computer vision models and pipelines.",
    glink:
      "https://drive.google.com/file/d/1KwX9ZVtG8pxKzJ3KpTqNzUehLf4jd1qc/view?usp=sharing",
  },
  {
    title: "Flight Ticket Booking Management",
    category: "Project",
    date: "May – Jul 2023",
    description:
      "Full-stack Java application streamlining flight search, reservation, booking management, and cancellation workflows.",
    glink: "https://github.com/prathmesh-27/flight-ticket-management",
  },
];

const contactConfig = {
  YOUR_EMAIL: "prathmeshvairale1803@gmail.com",
  YOUR_FONE: "(+91) 88279-71844",
  description:
    "My inbox is always open. Whether you have an AI/full-stack role, a wild product idea, or just want to talk code and art — drop a note.",
};

export {
  info,
  socialprofils,
  dataportfolio,
  projectsOld,
  topWatchProjects,
  aboutInfo,
  heroInfo,
  tocItems,
  skillAndServicesData,
  archieveData,
  contactConfig,
  techStack,
};

export const GH = "https://github.com/MohammadElayyan117";
export const WA =
  "https://wa.me/962770376117?text=Hi%20Mohammad%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect.";
export const EMAIL = "mohamadelayyan84@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/mohammadelayyan1";
export const RESUME = "/Mohammad_Elayyan_CV.pdf";

export type NavItem = { id: string; label: string; hide?: boolean };

export const NAV: NavItem[] = [
  { id: "about", label: "About", hide: true },
  { id: "work", label: "Projects" },
  { id: "build", label: "Pipeline", hide: true },
  { id: "experience", label: "Experience", hide: true },
  { id: "skills", label: "Skills", hide: true },
  { id: "certs", label: "Certificates", hide: true },
];

export const WORDS = [
  "Python",
  "LangChain",
  "ChromaDB",
  "Ollama",
  "Streamlit",
  "RAGAS",
  "n8n",
  "ROS2",
  "OCR",
  "Computer vision",
  "Embedded systems",
  "JavaScript",
  "AI agents",
  "Edge-cloud AI",
  "Local LLMs",
  "Webhooks",
];

export const ROLES = [
  "RAG & local LLMs",
  "AI agents & automation",
  "computer vision systems",
  "robotics with ROS2",
  "edge-cloud AI",
];

export type Demo = {
  q: string;
  n: number;
  c: string[];
  a: string;
  f: string;
  l: string;
};

export const DEMOS: Demo[] = [
  {
    q: "What notice period does the supplier contract require?",
    n: 4,
    c: ["contract_a.pdf p.4", "contract_a.pdf p.9", "annex_b.pdf p.2"],
    a: "The supplier contract requires 30 days written notice before termination, with the exception listed in annex B.",
    f: "0.94",
    l: "1.8s",
  },
  {
    q: "Which invoices were above the approval limit?",
    n: 6,
    c: ["invoices_q3.pdf p.1", "policy.pdf p.3"],
    a: "Three invoices exceed the limit. All three were flagged for manual approval before payment.",
    f: "0.91",
    l: "2.1s",
  },
  {
    q: "How does the robot avoid obstacles?",
    n: 3,
    c: ["ros2_notes.md", "lidar_node.py"],
    a: "It reads LiDAR distances, slows down inside the safety radius and turns toward the clearest sector.",
    f: "0.89",
    l: "1.6s",
  },
];

export const STEPS: [string, string][] = [
  ["Documents", "PDF, text"],
  ["Chunk + embed", "split, vectorise"],
  ["ChromaDB", "vector store"],
  ["Retrieve", "top-k chunks"],
  ["Ollama LLM", "runs locally"],
  ["Answer + RAGAS", "cited, scored"],
];

export type Project = {
  n: string;
  title: string;
  desc: string;
  tags?: string[];
  repo: string;
  img: string;
  alt: string;
  rev?: boolean;
  mcp?: boolean;
  pos?: string;
};

export const FEATURED: Project[] = [
  {
    n: "01",
    title: "AI Knowledge MCP Server",
    desc: "A multilingual document-search server with BGE-M3 embeddings, ChromaDB and six MCP tools. Passes 25 automated tests, with GitHub Actions CI and Docker packaging.",
    tags: ["MCP", "BGE-M3", "ChromaDB", "PyTorch", "Python", "PyTest"],
    repo: "AI-Knowledge-MCP-Server",
    img: "/projects/mcp-showcase.svg",
    alt: "AI Knowledge MCP Server multilingual retrieval architecture",
    mcp: true,
  },
  {
    n: "02",
    title: "Noor, an Arabic tutor for autistic children",
    desc: "Team project. An Arabic-tutoring robot on NVIDIA Jetson with a hybrid edge-cloud pipeline: Groq Whisper speech-to-text, Gemini for child-appropriate Arabic replies and ElevenLabs Arabic speech. Averaged about 1.3 s response latency over 10 trial runs.",
    tags: ["NVIDIA Jetson", "OpenCV", "Groq Whisper", "Gemini", "ElevenLabs", "Arduino"],
    repo: "noor-ai-arabic-tutor",
    img: "/projects/noor-showcase.jpg",
    alt: "Noor Arabic tutor for autistic children",
    rev: true,
  },
];

export const SMALL: Project[] = [
  {
    n: "03",
    title: "Local multi-document RAG assistant",
    desc: "Fully local multi-PDF Q&A with LangChain, Ollama, ChromaDB and Streamlit, benchmarked with RAGAS.",
    repo: "local-multi-document-rag-assistant",
    img: "/projects/rag-showcase-v5-purple.jpg",
    alt: "Local multi-document RAG assistant interface",
    pos: "left top",
  },
  {
    n: "04",
    title: "Invoice OCR validation",
    desc: "n8n, vision AI and webhooks turn invoices into validated, structured JSON.",
    repo: "ai-invoice-ocr-validation",
    img: "/projects/invoice-showcase.jpg",
    alt: "Invoice OCR workflow",
  },
  {
    n: "05",
    title: "English speaking coach",
    desc: "Ollama, browser speech recognition and text-to-speech with correction modes.",
    repo: "local-ai-english-speaking-coach",
    img: "/projects/coach-showcase.jpg",
    alt: "Local English speaking coach",
  },
];

export const STATS: { to?: number; text?: string; label: string }[] = [
  { to: 11, label: "public repositories" },
  { to: 6, label: "MCP tools in the knowledge server" },
  { text: "1.3 s", label: "average Noor response latency" },
  { to: 25, label: "passing tests in the MCP server" },
];

export const EXPERIENCE: { date: string; title: string; text?: string }[] = [
  {
    date: "MAR 2025 – PRESENT",
    title: "Freelance AI Automation & Embedded Systems Developer",
    text: "Build n8n and AI workflows with Python, APIs, JSON and webhooks, including invoice OCR with automated validation. Prototype and test Arduino and ESP32 IoT devices, and troubleshoot integration, automation logic and system behaviour.",
  },
  {
    date: "JUL 2026",
    title: "B.Sc. Intelligent Systems Engineering",
    text: "Tafila Technical University, Jordan. Team project: Noor, an Arabic tutor robot for autistic children.",
  },
  { date: "2023 – 2025", title: "IEEE Member" },
];

export const SKILLS: { name: string; items: string[] }[] = [
  { name: "Programming", items: ["Python", "C", "C++", "JavaScript", "TypeScript", "SQL"] },
  {
    name: "LLMs & RAG",
    items: [
      "RAG",
      "LangChain",
      "Ollama",
      "ChromaDB",
      "BGE-M3",
      "MMR retrieval",
      "RAGAS",
      "Function calling",
      "AI agents",
      "MCP",
    ],
  },
  {
    name: "AI, ML & speech APIs",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "Hugging Face",
      "ONNX Runtime",
      "Gemini",
      "Groq Whisper",
      "ElevenLabs",
      "OpenAI",
      "Claude",
      "WebRTC VAD",
    ],
  },
  {
    name: "Vision & robotics",
    items: ["OpenCV", "YOLO", "OCR", "NVIDIA Jetson", "ROS2", "Arduino", "ESP32", "Sensor fusion"],
  },
  {
    name: "Automation & backend",
    items: ["n8n", "FastAPI", "REST APIs", "Webhooks", "Workflow automation"],
  },
  {
    name: "Tools",
    items: ["Linux", "Git", "GitHub Actions CI", "Docker", "Streamlit", "Google Colab"],
  },
];

export const CERTS: { src: string; label: string; alt: string }[] = [
  { src: "/certifications/python-ml-ai.webp", label: "Python, ML and AI", alt: "Python, machine learning and AI certificate" },
  { src: "/certifications/ai-automation-n8n.webp", label: "AI automation with n8n", alt: "AI automation with n8n certificate" },
  { src: "/certifications/ros2-jea.webp", label: "ROS2", alt: "ROS2 certificate" },
  { src: "/certifications/robotics-autonomous.webp", label: "Robotics and autonomous systems", alt: "Robotics and autonomous systems certificate" },
  { src: "/certifications/embedded-iot.webp", label: "Embedded systems and IoT", alt: "Embedded systems and IoT certificate" },
  { src: "/certifications/aspnet-backend.webp", label: "ASP.NET backend", alt: "ASP.NET backend certificate" },
  { src: "/certifications/mobile-app-development.webp", label: "Mobile app development", alt: "Mobile app development certificate" },
];

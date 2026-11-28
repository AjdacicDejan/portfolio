export const site = {
  name: "Dejan Ajdacic",
  role: "Full-Stack & AI Engineer",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-pink-phi-7s354kcsh4.vercel.app",
  upwork: "https://www.upwork.com/freelancers/~010a4bcce33c2fe58e",
  location: "Serbia (CET)",
  description:
    "Full-stack developer and AI/ML engineer building web apps, SaaS products and AI features with Next.js, Python and LLMs.",
};

export const services = {
  web: {
    label: "Full-stack web apps",
    title: "From MVP to paying users",
    intro: "Next.js, React, Node.js and PostgreSQL, deployed and documented.",
    items: [
      "MVPs and SaaS apps with accounts, roles, Stripe payments and admin panels",
      "Dashboards and internal tools that replace spreadsheets",
      "Booking systems, client portals and CRMs",
      "Figma to Next.js, or I design the UI myself",
      "Fixes and new features on existing React / Node apps",
    ],
  },
  ai: {
    label: "AI & machine learning",
    title: "Models that do real work",
    intro: "Python, PyTorch and LLM APIs, delivered as a service your app can call.",
    items: [
      "Document AI: data extraction from PDFs, invoices and scans (OCR + LLMs)",
      "RAG chatbots and document Q&A with source citations",
      "NLP: classification, entity extraction, sentiment, summarization",
      "Computer Vision: classification, object detection, segmentation",
      "Model training, evaluation and deployment behind a FastAPI endpoint",
    ],
  },
};

export const workflow = [
  { title: "Scope", text: "A short call or chat, then a written plan: features, milestones, price and timeline." },
  { title: "Prototype", text: "A clickable preview or a proof of concept on your real data within the first week." },
  { title: "Build", text: "Weekly milestones with a live demo link and a short progress note every few days." },
  { title: "Launch", text: "Deployment, a README and a handover. The code lives in your GitHub from day one." },
];

export const stack = {
  Web: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Supabase", "Prisma", "Stripe", "Vercel"],
  "AI / ML": ["Python", "PyTorch", "Hugging Face", "scikit-learn", "OpenCV", "FastAPI", "OpenAI API", "Claude API", "pgvector", "Docker"],
  Design: ["Figma", "UX research", "Wireframing", "Design systems", "Responsive UI"],
};

export const education = [
  { title: "Master's studies, AI / Machine Learning", meta: "Modules: Natural Language Processing, Computer Vision · in progress" },
  { title: "Bachelor's, Telecommunications Engineering", meta: "Military Academy, Belgrade · 2021 to 2025" },
  { title: "Languages", meta: "English (fluent), French (conversational), Serbian (native)" },
];

export type Track = "web" | "ai";
export type Status = "In development" | "Planned" | "Live";

export type Project = {
  slug: string;
  name: string;
  track: Track;
  status: Status;
  tagline: string;
  summary: string;
  problem: string;
  approach: string[];
  features: string[];
  architecture: string[]; // ordered pipeline, rendered as a flow
  stack: string[];
  success: { label: string; target: string }[];
  shows: string;
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "clientdesk",
    name: "ClientDesk",
    track: "web",
    status: "In development",
    tagline: "CRM and client portal for small service businesses",
    summary:
      "Owners track clients, projects and invoices; clients log in to see only their own work and pay invoices online.",
    problem:
      "Small agencies and freelancers run clients across spreadsheets, email threads and invoicing tools. Clients keep asking for status updates, and invoices get paid late because paying is a hassle.",
    approach: [
      "One workspace per business, with two roles: owner and client.",
      "Row Level Security in Postgres, so a client can never read another client's data, even through the API.",
      "Stripe Checkout on every invoice, with webhooks that mark it paid automatically.",
    ],
    features: [
      "Dashboard with active projects, open invoices and revenue this month",
      "Client list with search, filters and notes",
      "Projects with status, tasks and a timeline",
      "Invoices with Stripe payment links and automatic status updates",
      "Client portal showing only that client's projects and invoices",
      "Demo account with realistic seed data",
    ],
    architecture: ["Next.js App Router", "Supabase Auth", "Postgres + RLS", "Stripe Checkout", "Webhook → invoice paid"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Stripe"],
    success: [
      { label: "Roles enforced in the database", target: "100% of tables under RLS" },
      { label: "Lighthouse performance", target: "90+ on dashboard" },
      { label: "Invoice to paid", target: "Under 60 seconds in demo" },
    ],
    shows: "Roles and permissions, payments, a real dashboard",
  },
  {
    slug: "slotwise",
    name: "Slotwise",
    track: "web",
    status: "Planned",
    tagline: "Online booking with deposits for clinics, salons and coaches",
    summary:
      "Customers pick a free slot and pay a deposit; staff get a day view, email reminders and a no-show report.",
    problem:
      "Appointment businesses lose money to phone tag and no-shows. Generic booking tools are expensive per seat and hard to brand.",
    approach: [
      "Availability computed from working hours, breaks and existing bookings, stored in UTC and shown in the customer's time zone.",
      "A deposit through Stripe holds the slot, which cuts no-shows.",
      "Reminder emails 24 hours and 2 hours before the appointment.",
    ],
    features: [
      "Public booking page per business with its own branding",
      "Staff calendar with day and week views",
      "Deposits and refunds through Stripe",
      "Email confirmations and reminders",
      "No-show and revenue report",
    ],
    architecture: ["Booking page", "Availability engine", "Stripe deposit", "PostgreSQL (Prisma)", "Scheduled reminders"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Resend"],
    success: [
      { label: "Double bookings", target: "0 under concurrent requests" },
      { label: "Time zone tests", target: "All slots correct across DST changes" },
      { label: "Booking flow", target: "Under 60 seconds on a phone" },
    ],
    shows: "Scheduling logic, time zones, payments, notifications",
  },
  {
    slug: "metricly",
    name: "Metricly",
    track: "web",
    status: "Planned",
    tagline: "Subscription SaaS with team workspaces and analytics",
    summary:
      "Sign-up, team workspaces, Stripe billing with plan limits, and a dashboard that turns raw events into charts.",
    problem:
      "Most SaaS MVPs need the same foundation: accounts, teams, billing and usage limits. Building it from scratch for every product is slow and error-prone.",
    approach: [
      "Multi-tenant data model with workspace-level isolation.",
      "Stripe Billing subscriptions with plan limits enforced on the server.",
      "An event ingestion endpoint and pre-aggregated daily metrics, so charts stay fast as data grows.",
    ],
    features: [
      "Email and OAuth sign-up, team invites and roles",
      "Free, Pro and Team plans with Stripe Billing and a customer portal",
      "Event API with API keys per workspace",
      "Dashboard with time-series charts, filters and CSV export",
      "Usage limits with upgrade prompts",
    ],
    architecture: ["Next.js", "Auth + workspaces", "Event API", "Daily aggregates", "Charts", "Stripe Billing"],
    stack: ["Next.js", "Node.js", "Supabase", "PostgreSQL", "Stripe Billing", "Recharts"],
    success: [
      { label: "Dashboard load", target: "Under 1 s with 1M events" },
      { label: "Plan limits", target: "Enforced server-side, covered by tests" },
      { label: "Billing", target: "Upgrade and downgrade without manual steps" },
    ],
    shows: "Multi-tenant data, subscriptions, charts",
  },
  {
    slug: "invoicelens",
    name: "InvoiceLens",
    track: "ai",
    status: "In development",
    tagline: "Document AI that turns invoices and receipts into clean data",
    summary:
      "Upload a PDF or a phone photo and get vendor, date, line items, tax and total, ready for a spreadsheet or an accounting API.",
    problem:
      "Finance teams still type invoice data by hand. Template-based OCR breaks whenever a vendor changes its layout.",
    approach: [
      "OCR with layout information, so the model knows where each piece of text sits on the page.",
      "An LLM extracts fields into a strict JSON schema, with validation for totals, dates and tax.",
      "Low-confidence fields are flagged for a human to review instead of being silently guessed.",
    ],
    features: [
      "Upload PDFs, scans and phone photos",
      "Extraction of vendor, dates, line items, tax and totals",
      "Automatic checks: line items add up to the total",
      "Review screen that highlights each field on the original document",
      "Export to CSV, JSON or an accounting API",
    ],
    architecture: ["Upload", "Pre-processing (OpenCV)", "OCR + layout", "LLM → JSON schema", "Validation", "Review UI / export"],
    stack: ["Python", "OpenCV", "OCR", "LLM API", "FastAPI", "Next.js"],
    success: [
      { label: "Field-level accuracy", target: "95%+ on a 50-document test set" },
      { label: "Totals check", target: "Every mismatch flagged" },
      { label: "Processing time", target: "Under 10 s per page" },
    ],
    shows: "OCR, structured LLM output, evaluation on a test set",
  },
  {
    slug: "docschat",
    name: "DocsChat",
    track: "ai",
    status: "Planned",
    tagline: "RAG chatbot that answers from your documents and cites the page",
    summary:
      "Answers questions from a company's own manuals and policies, cites the exact page, and says it doesn't know when the answer isn't there.",
    problem:
      "Staff and customers can't find answers buried in long PDFs. Generic chatbots make things up, which is worse than no answer.",
    approach: [
      "Documents are split by structure (headings, tables), embedded and stored in pgvector.",
      "Hybrid search (keywords + vectors) and re-ranking pick the best passages.",
      "The model answers only from retrieved passages and must cite them; otherwise it says it doesn't know.",
    ],
    features: [
      "Upload PDFs, Word files and web pages",
      "Answers with clickable citations to the source page",
      "\"I don't know\" when the documents don't contain the answer",
      "Admin view of unanswered questions to fill documentation gaps",
      "Evaluation set and dashboard for answer quality",
    ],
    architecture: ["Ingest + chunk", "Embeddings", "pgvector", "Hybrid search + re-rank", "LLM with citations", "Chat UI"],
    stack: ["Python", "pgvector", "Embeddings", "OpenAI / Claude API", "FastAPI", "Next.js"],
    success: [
      { label: "Correct, cited answers", target: "90%+ on 30 test questions" },
      { label: "Made-up answers", target: "0 on out-of-scope questions" },
      { label: "Response time", target: "Under 3 s" },
    ],
    shows: "Retrieval, grounding, honest evaluation",
  },
  {
    slug: "shelfscan",
    name: "ShelfScan",
    track: "ai",
    status: "Planned",
    tagline: "Object detection that counts products and finds empty shelf space",
    summary:
      "A custom detection model trained on a hand-labelled dataset, served through an API with a simple web demo.",
    problem:
      "Stores check shelves by walking the aisles. Empty spots go unnoticed for hours and cost sales.",
    approach: [
      "A labelled dataset of shelf photos with product and empty-space classes.",
      "Fine-tune a YOLO detector, with augmentation for lighting and angle.",
      "Serve the model behind an API and show results as boxes and counts in a web demo.",
    ],
    features: [
      "Product and empty-space detection on shelf photos",
      "Per-shelf counts and an out-of-stock alert",
      "Web demo on Hugging Face Spaces",
      "Training notebook and evaluation report",
    ],
    architecture: ["Labelled dataset", "Augmentation", "YOLO fine-tuning", "Evaluation (mAP)", "API", "Web demo"],
    stack: ["PyTorch", "YOLO", "OpenCV", "Data labelling", "FastAPI", "Hugging Face Spaces"],
    success: [
      { label: "mAP@0.5", target: "0.85+ on held-out photos" },
      { label: "Inference", target: "Under 100 ms per image on GPU" },
      { label: "Empty-space recall", target: "90%+" },
    ],
    shows: "Dataset work, training, evaluation, deployment",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const profile = {
  name: "Maharaja S",
  role: "Full-Stack Developer",
  location: "Chennai, India",
  timezone: "IST · UTC+5:30",
  email: "maharaja2632002@gmail.com",
  resume: "/Maharaja-S-Full-Stack-Developer-Resume.pdf",
  site: "https://maharaja-3d-portfolio.vercel.app/",
  links: {
    github: "https://github.com/Maharaja2026",
    linkedin: "https://www.linkedin.com/in/maharaja-s-206600198/",
  },
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const about = {
  lead: "I'm a full-stack developer with nearly three years of experience taking web and mobile products from feature design to deployment.",
  body: [
    "Most of my work sits where interfaces meet systems: responsive React and Next.js front ends, REST APIs in Node.js, Spring Boot and FastAPI, data in PostgreSQL, MySQL, MongoDB and Supabase, and third-party AI services connected to real product workflows.",
    "I care about the whole delivery, not just the first commit. That means clear API contracts, secure authentication, CI/CD, testing, and the steady debugging and maintenance that keep an application healthy after launch.",
  ],
  facts: [
    { value: "~3 yrs", label: "Building production software" },
    { value: "3", label: "Companies, all onsite roles" },
    { value: "8+", label: "Android apps on Google Play" },
    { value: "2", label: "App stores shipped to: Apple and Google" },
  ],
  capabilities: [
    {
      title: "Web applications",
      text: "Responsive interfaces in React and Next.js, from component architecture to production deployment.",
    },
    {
      title: "Backend & APIs",
      text: "RESTful services in Node.js, Express, Spring Boot and FastAPI, with JWT and OAuth authentication.",
    },
    {
      title: "Mobile apps",
      text: "Cross-platform apps with React Native and Expo, published to the App Store and Google Play.",
    },
    {
      title: "AI integration",
      text: "Third-party AI services wired into web and mobile workflows, from activity tracking to photo tools.",
    },
  ],
};

export const experience = [
  {
    company: "iCorp Overseas Consulting",
    role: "Senior Full-Stack Developer",
    period: "Dec 2025 — Nov 2026",
    location: "Madurai, Tamil Nadu · Onsite",
    points: [
      "Delivered full-stack web features with Next.js, Node.js and Express.js, turning product requirements into responsive interfaces backed by connected server workflows.",
      "Designed and implemented RESTful endpoints and server-side business logic supporting both web and mobile applications.",
      "Built cross-platform mobile features with React Native and Expo, integrating app screens with backend APIs and services.",
      "Integrated third-party AI services into web and mobile workflows, connecting AI capabilities to application interfaces and backend logic.",
      "Owned end-to-end feature delivery, including Supabase data integration, debugging, testing and ongoing maintenance.",
    ],
    stack: ["Next.js", "Node.js", "Express.js", "React Native", "Expo", "Supabase", "AI APIs"],
  },
  {
    company: "Codework",
    role: "Software Developer",
    period: "Nov 2024 — Nov 2025",
    location: "Chennai, Tamil Nadu · Onsite",
    points: [
      "Shipped responsive full-stack features with Next.js and Tailwind CSS, integrating PostgreSQL data through Spring Boot services.",
      "Designed and integrated RESTful APIs to retrieve, process and serve application data to front-end components.",
      "Implemented Java and Spring Boot business logic and secured API endpoints with JWT-based authentication.",
      "Diagnosed and resolved application defects through backend debugging, targeted fixes and ongoing maintenance.",
      "Worked with cross-functional teams in an Agile workflow, using Git and GitHub for version control and code reviews.",
    ],
    stack: ["Next.js", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "JWT"],
  },
  {
    company: "TCARE",
    role: "Software Developer Intern",
    period: "Feb 2024 — Oct 2024",
    location: "Chennai, Tamil Nadu · Onsite",
    points: [
      "Built and enhanced web application features with Java, Spring Boot, React.js and MySQL alongside senior developers.",
      "Implemented and tested RESTful API endpoints and supported JWT-based authentication across application workflows.",
    ],
    stack: ["Java", "Spring Boot", "React.js", "MySQL", "REST APIs"],
  },
];

export const projects = [
  {
    id: "frogr",
    name: "Frogr",
    tagline: "Hyperlocal gig-work marketplace",
    category: "Marketplace · Web, PWA & Android",
    summary:
      "A marketplace that connects individuals and businesses with nearby workers for short-term delivery, shopping, errands, home assistance and local service jobs.",
    problem:
      "Short, local jobs need a fast way to reach people nearby. Frogr lets a provider post a task and have nearby workers discover, accept and complete it.",
    contribution:
      "Delivered the web platform and Progressive Web App with Next.js, Express.js and Tailwind CSS, and developed the Android app with React Native and Expo, wiring in backend services for job discovery, acceptance and task tracking.",
    features: [
      "Provider, worker and broker workflows",
      "Job posting with direct acceptance",
      "OTP verification",
      "WhatsApp and SMS notifications",
      "WebSocket live updates",
      "Maps and in-app chat",
      "Ratings",
      "Cash and UPI payments",
    ],
    stack: ["Next.js", "Express.js", "React Native", "Expo", "PWA", "Tailwind CSS"],
    links: [{ label: "Visit frogr.in", href: "https://frogr.in" }],
    visual: { type: "browser", src: "/projects/frogr.webp", url: "frogr.in", alt: "Frogr website home page with the “Make it happen” hero and waitlist form" },
  },
  {
    id: "legislative-pdf",
    name: "Legislative PDF Viewer",
    tagline: "High-performance document platform",
    category: "Document platform · Web",
    summary:
      "A PDF platform for legislative documents with flipbook and continuous-scroll reading modes, precise search highlighting and AI-driven sentiment analysis.",
    problem:
      "Long legislative PDFs are heavy to render and hard to search. The viewer keeps large documents fast, searchable and easy to navigate.",
    contribution:
      "Engineered the viewer with Next.js 15, React 18, react-pdf and pdfjs-dist, including overlay-based search highlighting across formatted text and headings, page virtualization and keyboard-friendly Radix UI controls.",
    metrics: [
      { value: "80–90%", label: "Lower memory usage through page virtualization" },
      { value: "40%", label: "Less re-render overhead with debounced zoom" },
      { value: "60%", label: "Lower highlight latency via devicePixelRatio tuning" },
    ],
    features: [
      "Flipbook and continuous-scroll modes",
      "Keyboard navigation, zoom, pan and fullscreen",
      "Cookie-based auth and document sharing",
      "TanStack Table sorting, filtering and pagination",
      "AI sentiment analysis",
    ],
    stack: ["Next.js", "React", "PDF.js", "react-pdf", "Radix UI", "Tailwind CSS"],
    links: [],
    visual: { type: "metrics" },
  },
  {
    id: "little-sparks",
    name: "Little Sparks",
    tagline: "Childcare management app",
    category: "Childcare platform · iOS, Android & API",
    summary:
      "A cross-platform childcare management app for parents and daycare administrators, released on the Apple App Store and Google Play Store.",
    problem:
      "Daycare teams and parents need one shared place for the day: activities, attendance, photos, notifications and billing.",
    contribution:
      "Built the React Native and Expo app and FastAPI services for AI-assisted activity tracking, parent notifications and automated reports, secured with JWT and role-based access control.",
    metrics: [{ value: "99.9%", label: "Reported uptime of the service I helped maintain" }],
    features: [
      "Push notifications",
      "Photo sharing",
      "Attendance and billing",
      "Automated reports",
      "PostgreSQL with Alembic migrations",
      "GitHub Actions CI/CD",
    ],
    stack: ["React Native", "Expo", "Next.js", "FastAPI", "PostgreSQL", "JWT"],
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.app.littlesparks" }],
    visual: {
      type: "phones",
      images: [
        { src: "/projects/little-sparks-1.webp", alt: "Little Sparks sign-in screen" },
        { src: "/projects/little-sparks-3.webp", alt: "Little Sparks dashboard with attendance and activities" },
        { src: "/projects/little-sparks-4.webp", alt: "Little Sparks daily activities timeline" },
      ],
    },
  },
  {
    id: "subin-tv",
    name: "Subin TV",
    tagline: "Automated content platform",
    category: "Media platform · Web & automation",
    summary:
      "An automated content-management platform behind the Subin TV website, with video and content workflows driven by the YouTube Data API and Google Drive API.",
    problem:
      "A video-first website has to stay in sync with a constant flow of new uploads. The platform automates content ingestion and delivery.",
    contribution:
      "Built the Next.js front end and FastAPI backend with API integrations, caching and scheduled cron jobs, deployed on Vercel and Render with GitHub Actions CI/CD, automated tests, health monitoring and zero-downtime releases.",
    features: [
      "YouTube Data API and Google Drive API integration",
      "Caching and scheduled cron jobs",
      "Automated tests and health monitoring",
      "Zero-downtime releases",
    ],
    stack: ["Next.js", "FastAPI", "YouTube Data API", "Google Drive API", "Vercel", "Render"],
    links: [{ label: "Visit subintv.in", href: "https://www.subintv.in" }],
    visual: { type: "browser", src: "/projects/subin-tv.webp", url: "subintv.in", alt: "Subin TV website home page with live TV banner and popular videos" },
  },
  {
    id: "need-any-tool",
    name: "Need Any Tool",
    tagline: "Android applications portfolio",
    category: "Android apps · Google Play",
    summary:
      "A portfolio of Android apps across productivity, document management, AI photo editing, education, nutrition, fitness, gaming and utilities.",
    problem:
      "Focused, offline-friendly tools for everyday tasks, from editing PDFs to tracking meals, without a heavyweight app for each.",
    contribution:
      "Built and maintained the apps end to end: UI and feature development, debugging, testing, maintenance and Google Play releases.",
    features: [
      "Offline PDF tools",
      "Stockfish chess integration",
      "AI-assisted passport and ID photos",
      "QR and barcode scanning",
      "Workout tracking",
      "Unit conversion",
    ],
    apps: [
      "PDF Toolkit Pro",
      "Offline Chess: Stockfish AI",
      "AI Passport & ID Photo Maker",
      "SpeakReady: AI English Tutor",
      "AI Calorie Tracker: NutraLens",
      "QR & Barcode Scanner",
      "Home Workout: No Equipment",
      "Unit Converter: Offline",
    ],
    stack: ["Android", "Mobile development", "AI integration"],
    links: [{ label: "Google Play portfolio", href: "https://play.google.com/store/apps/developer?id=Need+Any+Tool" }],
    visual: { type: "image", src: "/projects/need-any-tool.webp", alt: "Need Any Tool developer page on Google Play showing six of the published apps" },
  },
];

export const skills = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript"] },
  {
    group: "Frontend",
    items: ["React.js", "Next.js", "Redux", "Tailwind CSS", "Material UI", "Ant Design", "Bootstrap", "HTML", "CSS"],
  },
  { group: "Backend", items: ["Node.js", "Express.js", "FastAPI", "Spring Boot", "Hibernate"] },
  { group: "Mobile", items: ["React Native", "Expo", "Android & iOS development", "App Store publishing"] },
  { group: "APIs & Auth", items: ["RESTful APIs", "JWT authentication", "OAuth", "Third-party API integration"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"] },
  {
    group: "Tools & DevOps",
    items: ["Git", "GitHub Actions", "Docker", "CI/CD", "AWS", "Vercel", "Render", "Alembic", "Flyway"],
  },
  { group: "Practices", items: ["Agile / Scrum", "Microservices", "MVC architecture", "Test-driven development"] },
];

export const education = {
  degree: "B.Tech, Information Technology",
  school: "Francis Xavier Engineering College",
  place: "Tirunelveli, Tamil Nadu",
  period: "2019 — 2023",
};

export const certifications = [
  {
    title: "Certificate of Recognition",
    issuer: "Codework",
    href: "https://drive.google.com/file/d/1JEO_o5ZIQeOUwLResbakpjaTNmwx0ev_/view?usp=sharing",
  },
  {
    title: "Java Full-Stack Development",
    issuer: "QSpiders",
    href: "https://drive.google.com/file/d/1jOC6tZ7xoXv88hGMMWhzTmRG9A-f9TPb/view?usp=sharing",
  },
];

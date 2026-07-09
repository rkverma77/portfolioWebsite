export const personalDetails = {
  name: "Roshan Kumar Verma",
  title: "Full Stack Developer",
  email: "roshan34.work@gmail.com",
  phone: "+91-9730959793",
  location: "Jalandhar, Punjab, India",
  about: "I am a Full-Stack developer currently pursuing my B.Tech in Computer Science and Engineering at Dr. B. R. Ambedkar National Institute of Technology, Jalandhar. I am deeply passionate about algorithmic problem solving and developing scalable web applications. I love building MERN stack applications and optimizing backend systems.",
  socials: {
    linkedin: "https://www.linkedin.com/in/roshan-verma-367109282/",
    github: "https://github.com/rkverma77",
    codeforces: "https://codeforces.com/profile/rkverma77",
    leetcode: "https://leetcode.com/u/roshankv_cs_23/",
    codechef: "https://www.codechef.com/users/rkverma77"
  }
};

export const education = [
  {
    degree: "B.Tech - Computer Science and Engineering",
    institution: "Dr. B. R. Ambedkar National Institute of Technology, Jalandhar",
    duration: "2023 – 2027",
    score: "CGPA: 7.59/10"
  }
];

export const skills = [
  { name: "C++", category: "Languages" },
  { name: "C", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "SQL", category: "Languages" },
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "WebSocket", category: "Backend" },
  { name: "MongoDB", category: "Databases" },
  { name: "PostgreSQL", category: "Databases" },
  { name: "MySQL", category: "Databases" },
  { name: "Git/GitHub", category: "Tools" },
  { name: "Linux", category: "Tools" }
];

export const projects = [
  {
    title: "HireSync.ai",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "JWT", "Zod"],
    description: "Upload your resume, analyze job descriptions, detect skill gaps, generate ATS-optimized resumes, and get AI-powered interview questions — all in one platform.",
    detailedDescription: [
      "Built and deployed a full-stack GenAI career platform that analyzes up to 3MB PDFs against job descriptions to extract skill gaps with resource links, map role upgrade plans, and automate 7-day interview prep to boost success rates by 40%.",
      "Implemented a custom 4-key round-robin Gemini pool to eliminate rate limits, using strict Zod validation to guarantee 100% reliable JSON generation across 4 complex categories (including match metrics and 20+ interview questions).",
      "Compiled ATS-ready PDFs in under 3s using pdfmake and implemented database caching to reduce repeat download latency by over 99% (under 100ms), driving redundant AI API costs to zero.",
      "Designed a secure authentication pipeline featuring HTTP-only JWTs, real-time database blacklisting, and a 20-request/hour token-bucket rate limit to eliminate unauthorized session reuse."
    ],
    github: "https://github.com/rkverma77/hiresync.ai",
    live: "https://hiresync-ai-coral.vercel.app"
  },
  {
    title: "DB Optima",
    tech: ["Next.js", "TypeScript", "SQLite/WASM", "Gemini AI", "PostgreSQL", "Drizzle ORM"],
    description: "A tool to visualize SQL queries and database optimizations.",
    detailedDescription: [
      "Built and deployed a SQL visualization platform that animates complex database queries row-by-row, building a custom parser and a client-side execution engine to demonstrate operations in real time.",
      "Integrated an AI model to automatically detect inefficient SQL and generate optimized rewrites, improving the accuracy of suggestions by feeding real execution plans to the AI.",
      "Benchmarked actual query performance by scaling test datasets up to 1 million rows, while enabling shareable query snapshots and streamlining seamless cloud deployment."
    ],
    github: "https://github.com/rkverma77/db-optima-sql-visualizer",
    live: "https://db-optima-sql-visualizer-web.vercel.app"
  },
  {
    title: "Chat-App",
    tech: ["React.js", "Node.js", "Express.js", "Socket.io", "MongoDB"],
    description: "Engineered a real-time MERN communication platform leveraging Socket.io to achieve sub-50ms latency for bi-directional messaging and live presence tracking.",
    detailedDescription: [
      "Built and deployed a real-time chat application capable of supporting 100+ active users concurrently, enabling instant live messaging and accurate online status tracking by utilizing WebSocket technology and managing an active user list.",
      "Secured all private application routes by building a custom login system with JWT authentication and HTTP-only cookies, which successfully protected user sessions from unauthorized access and common security vulnerabilities.",
      "Optimized an image-sharing pipeline by integrating cloud storage to asynchronously process base64 uploads, reducing average message payload size by 80% via CDN URL storage."
    ],
    github: "https://github.com/rkverma77/chat-App",
    live: "https://chat-app-3f6c.vercel.app"
  },
  {
    title: "Finlytics",
    tech: ["Next.js", "TypeScript", "React.js", "PostgreSQL", "Tailwind CSS", "Drizzle ORM", "Clerk Auth", "Plaid API"],
    description: "Architected type-safe Hono/Zod microservices with strict schema validation, optimizing PostgreSQL performance using strategic indexing and Drizzle ORM.",
    detailedDescription: [
      "Architected type-safe Hono/Zod microservices with strict schema validation, optimizing PostgreSQL performance using strategic indexing and Drizzle ORM."
    ],
    github: "https://github.com/rkverma77",
    live: ""
  },
  {
    title: "Gemini Clone",
    tech: ["React.js", "Vite", "Context API", "JavaScript", "CSS"],
    description: "Developed a high-performance AI chatbot interface using React and Vite, using the Gemini 2.5 Flash API with structured output for clean markdown/code responses.",
    detailedDescription: [
      "Developed a high-performance AI chatbot interface using React and Vite, using the Gemini 2.5 Flash API with structured output for clean markdown/code responses."
    ],
    github: "https://github.com/rkverma77/geminiClone",
    live: "https://gemini-clone-xi-sooty.vercel.app"
  }
];

export const achievements = [
  {
    title: "Knight on LeetCode",
    description: "Secured Knight (Max Rating : 1956) global standings on LeetCode, notably ranking 158th in Weekly Contest 465, 885th in Biweekly Contest 164, and 653rd in Biweekly Contest 161."
  },
  {
    title: "Specialist on Codeforces",
    description: "Achieved Specialist (Max Rating : 1533) status on Codeforces and demonstrated high-level algorithmic proficiency by securing a global rank of 1318th in Codeforces Round 1542, 1949th in Round 1056, and 1318th in Round 996."
  },
  {
    title: "4-Star Coder on CodeChef",
    description: "Attained 4-Star (Max Rating : 1818) Coder status on CodeChef and demonstrated consistent excellence with global ranks of 74th in Starter 210, 126th in Starters 209, 133rd in Starters 195, 687th in Starters 186 and 469th in Starters 183."
  },
  {
    title: "Runner-up CODE ARENA 2.0",
    description: "Ranked 2nd out of 40 participants at CODE ARENA 2.0, a competitive coding event hosted by PCCOER, reflecting proficiency in real-time coding challenges."
  }
];

export const certifications = [
  "Supervised Machine Learning: Regression and Classification",
  "Advanced Learning Algorithms"
];

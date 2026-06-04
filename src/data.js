export const data = {
  name: "Vissvapriya P",
  tagline: "Aspiring Software Engineer | Full Stack Developer | AI & Data Enthusiast",
  location: "Coimbatore, Tamil Nadu, India",
  email: "vissvapriyaperiyasam05@gmail.com",
  phone: "+91 8148469056",
  linkedin: "https://www.linkedin.com/in/vissvapriya-periyasamy-997847333/",
  github: "https://github.com/Vissvapriya",
  leetcode: "https://leetcode.com/u/Vissvapriya/",
  resumeFile: "/Vissvapriya_Resume.pdf",  // PDF is in portfolio-site/public/

  about: `I'm a passionate Computer Science Engineering student at Sri Eshwar College of Engineering (Batch 2024–2028), driven by a love for building scalable, real-world applications. With hands-on experience in Full-Stack Development through my internship at NoviTech R&D, I've shipped production-grade MERN applications and RESTful APIs.

Beyond code, I thrive on solving algorithmic challenges, exploring Generative AI, and contributing to open-source. I believe great software is not just about functionality — it's about crafting experiences that matter.`,

  stats: [
    { label: "Projects Built",     value: "5+",    icon: "🚀" },
    { label: "LeetCode Solved",    value: "202+",  icon: "💡" },
    { label: "Certifications",     value: "5",     icon: "🏅" },
    { label: "Internship Months",  value: "3",     icon: "💼" },
  ],

  interests: [
    "Full Stack Development (MERN Stack)",
    "Artificial Intelligence & Generative AI",
    "Data Analytics & Visualization",
    "Software Engineering & System Design",
    "Competitive Programming",
    "Open Source Contribution",
  ],

  education: [
    {
      school: "Sri Eshwar College of Engineering",
      degree: "B.E. – Computer Science and Engineering",
      period: "2024 – 2028",
      score: "CGPA: 8.43",
      detail: "Specialized coursework in DSA, DBMS, OS, CN, Software Engineering & AI fundamentals.",
    },
    {
      school: "Point Calimere International School",
      degree: "Higher Secondary Education (Class XII)",
      period: "2023 – 2024",
      score: "76.8%",
      detail: "Physics, Chemistry, Mathematics, Computer Science.",
    },
    {
      school: "Point Calimere International School",
      degree: "Secondary Education (Class X)",
      period: "2021 – 2022",
      score: "84.0%",
      detail: "Strong foundation in Mathematics, Science and Computer Applications.",
    },
  ],

  experience: [
    {
      role: "MERN Stack Developer Intern",
      company: "NoviTech R&D Private Limited",
      period: "2025 · 3 months",
      type: "Internship",
      points: [
        "Built and deployed full-stack web apps using MongoDB, Express.js, React.js, and Node.js.",
        "Designed pixel-perfect, responsive UIs with React and integrated them with RESTful backends.",
        "Authored and tested 20+ RESTful API endpoints using Postman and automated test suites.",
        "Optimized MongoDB queries reducing average response time by ~30%.",
        "Participated in code reviews, sprint planning and Agile development cycles.",
      ],
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git", "Postman", "Agile"],
    },
  ],

  projects: [
    {
      title: "Loan Management System",
      emoji: "🏦",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
      desc: "End-to-end loan processing platform that automates the lifecycle from application submission through document verification, approval workflows and repayment tracking.",
      features: [
        "JWT-based user authentication & role authorization",
        "Multi-step loan application with validation",
        "Document upload & verification workflow",
        "Admin dashboard with analytics overview",
        "Automated email notifications on status change",
      ],
      github: "https://github.com/Vissvapriya",
      highlight: "Reduced manual processing time by ~60% through workflow automation.",
    },
    {
      title: "Gen AI News Analytics Pipeline",
      emoji: "🤖",
      stack: ["Python", "Generative AI", "LLMs", "NLP", "Streamlit", "Pandas", "MongoDB"],
      desc: "Intelligent news analytics platform that leverages Generative AI and NLP to ingest, summarize, classify and extract actionable insights from thousands of articles daily.",
      features: [
        "Automated multi-source news ingestion pipeline",
        "LLM-powered article summarization & Q&A",
        "Sentiment analysis with polarity scoring",
        "Topic clustering & trend detection",
        "Interactive Streamlit analytics dashboard",
      ],
      github: "https://github.com/Vissvapriya",
      highlight: "Processes 1000+ articles/day with 85%+ summarization accuracy.",
    },
    {
      title: "Smart Floor Plan Generator",
      emoji: "🏗️",
      stack: ["Python", "Machine Learning", "Scikit-Learn", "Flask", "NumPy", "Matplotlib"],
      desc: "AI-assisted architectural tool that generates optimized floor plan layouts from user constraints using supervised ML models trained on real-world floor plan datasets.",
      features: [
        "Constraint-based room layout generation",
        "ML regression model for space optimization",
        "Visual floor plan rendering with Matplotlib",
        "Web UI for interactive input & preview",
        "Export generated plans as PNG/PDF",
      ],
      github: "https://github.com/Vissvapriya",
      highlight: "Achieved 78% layout preference match in user testing.",
    },
    {
      title: "AI Online Exam Proctoring System",
      emoji: "📷",
      stack: ["Python", "OpenCV", "Flask", "HTML", "CSS"],
      desc: "Real-time web-based examination platform with computer vision proctoring that monitors student behavior and flags potential malpractice attempts automatically.",
      features: [
        "Live webcam feed with face detection (OpenCV)",
        "Multiple-face & gaze deviation alerts",
        "Tab-switch and window-blur detection",
        "Encrypted exam content delivery",
        "Admin dashboard with incident logs",
      ],
      github: "https://github.com/Vissvapriya",
      highlight: "Detected malpractice events with 92% precision in testing.",
    },
    {
      title: "Jumble Word Game",
      emoji: "🎮",
      stack: ["Python", "MongoDB"],
      desc: "Feature-rich console word puzzle game with tiered difficulty, timed challenges, a three-level hint system and a persistent leaderboard backed by MongoDB.",
      features: [
        "3 difficulty tiers with dynamic word pools",
        "Countdown timer with penalty scoring",
        "Progressive 3-level hint system",
        "Persistent leaderboard via MongoDB",
        "Player profiles & session history",
      ],
      github: "https://github.com/Vissvapriya",
      highlight: "Avg. session length of 18 minutes in user engagement tests.",
    },
  ],

  skills: {
    "Languages":       { items: ["C", "C++", "Python", "Java", "JavaScript"], color: "indigo" },
    "Frontend":        { items: ["React.js", "React Native", "Tailwind CSS", "HTML5", "CSS3"], color: "cyan" },
    "Backend":         { items: ["Node.js", "Express.js", "REST APIs", "Spring Boot", "Flask"], color: "violet" },
    "Databases":       { items: ["MongoDB", "MySQL"], color: "emerald" },
    "Tools":           { items: ["Git", "GitHub", "Postman", "Jupyter", "VS Code", "Streamlit"], color: "amber" },
    "CS Fundamentals": { items: ["DSA", "OOP", "DBMS", "Networking", "OS", "System Design"], color: "rose" },
  },

  achievements: [
    {
      title: "Smart India Hackathon",
      badge: "🏆",
      level: "National",
      desc: "Ranked in Top 50 teams nationally out of thousands of participants across India.",
      year: "2024",
    },
    {
      title: "SELF-E Hackathon",
      badge: "🥈",
      level: "Finalist",
      desc: "Selected as a finalist among hundreds of competing teams for innovative solution design.",
      year: "2024",
    },
    {
      title: "LeetCode",
      badge: "💡",
      level: "Active",
      desc: "202+ problems solved · Max Rating: 1289 · Global Rank: 739,874",
      year: "Ongoing",
    },
  ],

  leadership: [
    {
      role: "Student Placement Coordinator",
      org: "Sri Eshwar College of Engineering",
      icon: "🎯",
      desc: "Bridge between students and corporate recruiters — coordinating drives, managing documentation, preparing students through mock sessions and scheduling placement events.",
    },
    {
      role: "Student Lead – Events & Cultural Programs",
      org: "Centre of International Relations, SECE",
      icon: "🌐",
      desc: "Led and organized institutional-level events, cultural programs and international exchange initiatives, managing cross-functional student teams of 20+.",
    },
  ],

  certifications: [
    { title: "MERN Stack Internship Completion",    issuer: "NoviTech R&D Private Limited", year: "2025", color: "indigo" },
    { title: "Crash Course on Python",              issuer: "Google",                       year: "2025", color: "cyan"   },
    { title: "Mastering DSA using C and C++",       issuer: "Udemy",                        year: "2025", color: "violet"},
    { title: "C++ Training Program",                issuer: "IIT Bombay",                   year: "2024", color: "emerald"},
    { title: "C Programming Training Program",      issuer: "IIT Bombay",                   year: "2024", color: "amber" },
  ],

  objective: "To contribute as a Software Engineer in an innovative organization where I can leverage my skills in Full Stack Development, Artificial Intelligence, and Problem Solving while continuously learning and building impactful technology solutions.",
};

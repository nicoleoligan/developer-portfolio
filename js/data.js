/* =========================================================
   PORTFOLIO DATA — edit this file to personalise the site.
   Everything (name, bio, projects, tech stack, socials,
   education, experience) is rendered from here.
   ========================================================= */

const PORTFOLIO = {
  /* ---------- Identity ---------- */
  firstName: "Nicole",
  lastName: "Oligan",
  brand: "Nicole Oligan",
  academicStatus: "2nd Year BS Information Technology (BSIT) Student",
  headline: "Aspiring Full-Stack Web Developer",
  university: "PHINMA University of Pangasinan",
  photo: "assets/photo.jpg",          // profile photo (used in hero, About and Contact)
  photoCutout: "",                    // optional background-removed PNG for About; leave "" to use the framed photo

  /* Typing effect under the hero heading */
  roles: [
    "Full-Stack Web Developer",
    "Front-End Engineer",
    "Back-End & Database Builder",
    "UI / UX Enthusiast",
    "Problem Solver",
  ],

  heroIntro:
    "Aspiring Full-Stack Web Developer driven by curiosity and a passion for building. I enjoy experimenting with code, exploring new technologies, and turning ideas into working web applications, from clean, responsive interfaces to the server-side logic and databases behind them. I aim to build products that don't just look good, but feel great to use.",

  aboutBio: [
    "I'm a <strong>Junior Full-Stack Web Developer</strong> and BSIT student focused on building web applications that are both functional and engaging. I enjoy combining code, design, and interactive experiences to create meaningful digital products.",
    "I work across the stack: building responsive front ends with <strong>React, JavaScript, HTML5 and CSS3</strong>, writing server-side logic in <strong>PHP and Python</strong>, and managing data with <strong>MySQL, Firebase and Supabase</strong>. I use <strong>Git and GitHub</strong> for version control and deploy with <strong>Vite and Vercel</strong>, turning ideas into digital experiences that are intuitive, responsive, and impactful.",
  ],

  footerText:
    "Building modern, full-stack web experiences with clean code, sharp typography, and thoughtful interaction.",

  email: "oligannicole5@gmail.com",

  /* ---------- Social links ---------- */
  socials: [
    { type: "github",    label: "GitHub",    handle: "github.com/xamclo", url: "https://github.com/xamclo" },
    { type: "instagram", label: "Instagram", handle: "@tats.clo",         url: "https://www.instagram.com/tats.clo?exln=dWZncnM5ZWNxMmJm" },
  ],

  /* ---------- Education & Experience ---------- */
  education: [
    { title: "PHINMA University of Pangasinan", subtitle: "Bachelor of Science in Information Technology · 2nd Year", period: "Present", icon: "graduation" },
    { title: "Senior High School", subtitle: "Science, Technology, Engineering & Mathematics (STEM) Strand", period: "2022 – 2024", icon: "school" },
  ],
  /* Add real roles/internships here when you have them, e.g.
     { title: "Company Name", subtitle: "Web Developer Intern", period: "Jun – Aug 2026", icon: "briefcase" } */
  experience: [],
  /* Shown in the Experience column while the list above is empty */
  experienceEmpty: {
    title: "Seeking a Web Development Internship",
    subtitle: "Open to Full-Stack Web Development internship opportunities",
    icon: "briefcase",
  },

  /* ---------- Projects ---------- */
  projects: [
    {
      id: "cyber-dashboard",
      title: "Cyber Dashboard",
      short: "A real-time security dashboard built with React and Firebase that collects and analyses phishing link results.",
      description:
        "A real-time web dashboard for monitoring and analysing phishing data. The React front end visualises captured link activity and highlights suspicious patterns, while Firebase provides the real-time data layer, giving security teams a clean overview so they can act quickly.",
      image: "assets/projects/project-1.svg",
      tech: ["React", "JavaScript", "CSS3", "Firebase", "Git"],
      demo: "",
      repo: "",
    },
    {
      id: "ai-article-generator",
      title: "AI Article Generator",
      short: "An AI-powered web dashboard with a Python back end that generates, manages, and schedules article publishing.",
      description:
        "An AI-powered, automated article-creation web application. A Python back end generates articles from keywords or chosen topics, and an HTML, CSS and JavaScript dashboard brings SEO optimisation, content management, and publication scheduling together in one place.",
      image: "assets/projects/project-2.svg",
      tech: ["Python", "HTML5", "CSS3", "JavaScript", "VS Code"],
      demo: "",
      repo: "",
    },
    {
      id: "student-database",
      title: "Student Database",
      short: "A PHP and MySQL web platform for managing and monitoring student data in one central place.",
      description:
        "A database-driven student data management platform that centralises records, attendance, and class information. Built with PHP and MySQL on a XAMPP stack, it features fast search, role-based access, and a responsive HTML/CSS interface for administrators and teachers.",
      image: "assets/projects/project-3.svg",
      tech: ["PHP", "MySQL", "XAMPP", "HTML5", "CSS3"],
      demo: "",
      repo: "",
    },
  ],

  /* ---------- Tech stack (grouped by area of the stack) ---------- */
  techGroups: [
    { title: "Front-End",               items: ["React", "JavaScript", "HTML5", "CSS3", "Font Awesome"] },
    { title: "Back-End",                items: ["PHP", "Python"] },
    { title: "Databases & Backend Services", items: ["MySQL", "Firebase", "Supabase"] },
    { title: "Tools, Version Control & Deployment", items: ["Git", "GitHub", "Vite", "Vercel", "XAMPP"] },
  ],
};
PORTFOLIO.tech = PORTFOLIO.techGroups.flatMap((g) => g.items);

/* Icon sources for each technology (Devicon / Simple Icons CDN). */
const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
const TECH_ICONS = {
  "React":        { src: DEV + "react/react-original.svg" },
  "JavaScript":   { src: DEV + "javascript/javascript-original.svg" },
  "HTML5":        { src: DEV + "html5/html5-original.svg" },
  "CSS3":         { src: DEV + "css3/css3-original.svg" },
  "Font Awesome": { src: "https://cdn.simpleicons.org/fontawesome/538DD7" },
  "Python":       { src: DEV + "python/python-original.svg" },
  "PHP":          { src: DEV + "php/php-original.svg" },
  "MySQL":        { src: DEV + "mysql/mysql-original.svg" },
  "Supabase":     { src: DEV + "supabase/supabase-original.svg" },
  "Firebase":     { src: DEV + "firebase/firebase-original.svg" },
  "XAMPP":        { src: "https://cdn.simpleicons.org/xampp/FB7A24" },
  "Git":          { src: DEV + "git/git-original.svg" },
  "GitHub":       { src: DEV + "github/github-original.svg", invert: true },
  "Vite":         { src: DEV + "vitejs/vitejs-original.svg" },
  "Vercel":       { src: DEV + "vercel/vercel-original.svg", invert: true },
  "VS Code":      { src: DEV + "vscode/vscode-original.svg" },
  "TypeScript":   { src: DEV + "typescript/typescript-original.svg" },
  "Node.js":      { src: DEV + "nodejs/nodejs-original.svg" },
  "Tailwind CSS": { src: DEV + "tailwindcss/tailwindcss-original.svg" },
  "Three.js":     { src: DEV + "threejs/threejs-original.svg", invert: true },
};


// Content transcribed from Mohamed_Insan_CV.pdf, provided by Mohamed Insan.
export const profile = {
  name: "Mohamed Insan",
  role: "Full-Stack & Mobile Developer",
  location: "Sri Lanka",
  email: "mohamedinsan07@gmail.com",
  phone: "+94 77 991 0080",
  phoneLink: "+94779910080",
  github: "https://github.com/insan07",
  linkedin: "https://www.linkedin.com/in/mohamedinsan",
  website: "https://mohamedinsan.dev",
  resume: "/Mohamed_Insan_CV.pdf",
  bio: "I'm a Computer Science undergraduate at the University of Jaffna, Sri Lanka. I build web and mobile applications with React, Next.js, and React Native, and teach young learners to code at Code Club Sri Lanka.",
};

export const projects = [
  {
    title: "TVTI Management System",
    cover: { theme: "tvti", title: "TVTI", subtitle: "Learning, connected.", type: "Web & mobile learning portal" },
    body: "I co-developed the public course website and mobile learning portal for Twintec Vocational Training Institute. The portal checks seat availability and timetable conflicts when students book practical sessions. I also fixed mobile push notifications and navigation during email verification and password resets.",
    technologies: ["React", "React Native", "Express", "MongoDB"],
    github: "https://github.com/insan07/TVTI_project",
  },
  {
    title: "ClassPulse Attendance App",
    cover: { theme: "classpulse", title: "ClassPulse", subtitle: "Every class counts.", type: "Mobile timetable & attendance" },
    body: "I built a mobile timetable and attendance tracker that saves records on the device. Students can see their attendance rate and how many classes they can miss while meeting each course target.",
    technologies: ["React Native", "Expo", "TypeScript", "SQLite"],
    github: "https://github.com/insan07/attendance_app",
  },
  {
    title: "Cricket Scoring App",
    cover: { theme: "cricket", title: "Cricket Scoring", subtitle: "Follow every delivery.", type: "Scoring & tournament fixtures" },
    body: "I implemented ball-by-ball scoring for runs, wickets, and extras. A public scorecard shows batting and bowling figures and the run rate needed to win. I also generated round-robin and knockout fixtures from the teams, venues, and dates selected by organisers.",
    technologies: ["React", "TypeScript", "Supabase"],
    github: "https://github.com/insan07/cricket_scoring_application",
  },
  {
    title: "LearnPik",
    cover: { theme: "learnpik", title: "LearnPik", subtitle: "Make learning visual.", type: "Visual learning resource library" },
    body: "I developed a searchable library of diagrams, worksheets, and mind maps for students and teachers. Creators upload resources through a dashboard, and administrators review submissions.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    github: "https://github.com/insan07/EduVisuals",
    website: "https://learnpik.com",
  },
];

export const skills = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "Java", "Python", "SQL", "HTML", "CSS"] },
  { title: "Web & mobile", items: ["React", "Next.js", "React Native", "Expo", "React Navigation", "Tailwind CSS", "Zustand"] },
  { title: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT authentication", "Socket.IO"] },
  { title: "Data", items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma", "MySQL", "SQLite", "Supabase"] },
  { title: "Developer tools", items: ["Git", "GitHub", "npm", "Vite", "Webpack", "ESLint", "Expo Application Services (EAS)"] },
  { title: "Cloud services", items: ["Vercel", "Netlify", "Firebase Cloud Messaging", "Cloudinary"] },
  { title: "Design & media", items: ["UI/UX design", "Adobe Photoshop", "Adobe Illustrator", "Canva", "Social media marketing"] },
];

// portfolio.js — All portfolio content

export const profile = {
  name: "Harini Baskar",
  role: "Junior Software Developer",
  email: "harini29baskar@gmail.com",
  phone: "+91 7806963256",
  linkedin: "https://www.linkedin.com/in/harini-baskar29",
  github: "https://github.com/harinibaskar029-web",
  bio: [
    "I'm a <strong>Junior Software Developer</strong> with a B.Voc in Software Development from Holy Cross College, Trichy (CGPA 8.64/10).",
    "I have hands-on learning experience in <strong>Full Stack Development</strong>, <strong>UI/UX Design</strong>, <strong>IoT Systems</strong>, and <strong>Android App Development</strong> through various training programmes.",
    "I authored <strong>\"Students Rhythm\"</strong> — a <strong>World Record-holding Tamil Poetry book</strong> (2024) — and have been recognized with Leadership and Language Proficiency awards.",
  ],
  typedPhrases: [
    "Junior Software Developer",
    "Full Stack Developer",
    "UI/UX Designer",
    "IoT Enthusiast",
    "Python Developer",
  ],
};

export const stats = [
  { num: "8.64", label: "CGPA (UG)" },
  { num: "5+",   label: "Projects Built" },
  { num: "4",    label: "Trainings" },
  { num: "🏆",   label: "World Record Author" },
];

export const skills = [
  {
    category: "Programming Languages",
    icon: "fa-code",
    items: [
      { name: "Python",    icon: "🐍", level: 85 },
      { name: "Java",      icon: "☕", level: 75 },
      { name: "C# & .NET", icon: "🔷", level: 70 },
      { name: "C++",       icon: "➕", level: 68 },
    ],
  },
  {
    category: "Frontend & Design",
    icon: "fa-palette",
    items: [
      { name: "HTML & CSS",     icon: "🌐", level: 90 },
      { name: "UI & UX Design", icon: "🎨", level: 82 },
      { name: "Advanced Excel", icon: "📊", level: 88 },
      { name: "Canva",          icon: "🖼️", level: 80 },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "fa-tools",
    items: [
      { name: "Basic SQL",     icon: "🗄️", level: 72 },
      { name: "Google Sheets", icon: "📋", level: 85 },
      { name: "VS Code",       icon: "💻", level: 88 },
      { name: "Android Dev",   icon: "📱", level: 65 },
    ],
  },
];

export const projects = [
  {
    num: "01",
    title: "IoT-Based Smart Borewell Alert System",
    desc: "A smart safety system using IoT that triggers a buzzer alert when unusual activity is detected near a borewell — preventing accidents through real-time early warning.",
    tags: ["IoT", "Sensors", "Embedded Systems", "Safety Tech"],
    github: "https://github.com/harinibaskar029-web",
    demo: "#",
  },
  {
    num: "02",
    title: "PawHub App",
    desc: "A full-stack pet care application connecting pet owners with services, adoption listings, and community resources — built with a clean, user-friendly interface.",
    tags: ["Full Stack", "HTML/CSS", "Python", "Database"],
    github: "https://github.com/harinibaskar029-web",
    demo: "#",
  },
  {
    num: "03",
    title: "Online Jewellery App",
    desc: "A feature-rich full-stack e-commerce application for jewellery — with product listings, cart functionality, and a polished UI/UX design experience.",
    tags: ["Full Stack", "UI/UX", "E-Commerce", "HTML/CSS"],
    github: "https://github.com/harinibaskar029-web",
    demo: "#",
  },
  {
    num: "04",
    title: "Student Registration Form",
    desc: "A polished UI/UX design project — intuitive, accessible student registration form with a focus on clean layout, usability, and responsive design.",
    tags: ["UI/UX", "HTML", "CSS", "Figma"],
    github: "https://github.com/harinibaskar029-web",
    demo: "#",
  },
  {
    num: "05",
    title: "E-Commerce Research & Analytics",
    desc: "An in-depth research and analytics study on how e-commerce shapes daily life — covering consumer behaviour, adoption trends, and data-driven insights.",
    tags: ["Research", "Data Analysis", "Advanced Excel", "Analytics"],
    github: "https://github.com/harinibaskar029-web",
    demo: "#",
  },
];

export const education = [
  {
    degree: "B.Voc in Software Development",
    school: "Holy Cross College, Trichy-2",
    year: "2022 — 2025",
    grade: "CGPA: 8.64 / 10",
  },
  {
    degree: "HSC — Higher Secondary Certificate",
    school: "Mathura Vidhyalaya Matriculation Higher Secondary School, Periyakaruppur",
    year: "2021 — 2022",
    grade: "71%",
  },
  {
    degree: "SSLC — Secondary School Leaving Certificate",
    school: "Mathura Vidhyalaya Matriculation Higher Secondary School, Periyakaruppur",
    year: "2019 — 2020",
    grade: "98%",
  },
];

export const trainings = [
  {
    emoji: "🤖",
    title: "Master Class of Artificial Intelligence",
    company: "NoviTech",
    type: "Artificial Intelligence",
    desc: "Learned core AI concepts, machine learning fundamentals, and practical applications through an intensive training programme.",
  },
  {
    emoji: "🚀",
    title: "Full Stack Development Training",
    company: "DSI Technology Solutions",
    type: "Full Stack · Web Development",
    desc: "Gained hands-on knowledge in both frontend and backend web development, covering HTML, CSS, JavaScript, and server-side technologies.",
  },
  {
    emoji: "📱",
    title: "Android App Development Training",
    company: "DSI Technology Solutions",
    type: "Mobile Development",
    desc: "Studied Android application development concepts, UI design for mobile, and app lifecycle management.",
  },
  {
    emoji: "🎨",
    title: "UI/UX Design & C++ Training",
    company: "Hitakey Infosys",
    type: "Design · Systems Programming",
    desc: "Explored user interface and experience design principles alongside C++ programming fundamentals.",
  },
];

export const certifications = [
  { icon: "📊", name: "Advanced Excel",                  org: "Certification" },
  { icon: "🗣️", name: "Soft Skill Development",         org: "NPTEL" },
  { icon: "🤝", name: "Body Language — Key to Success",  org: "NPTEL" },
  { icon: "💻", name: "Domestic IT Helpdesk Attendant",  org: "PMKVY" },
];

export const achievements = [
  { icon: "🏆", color: "rgba(224,64,251,0.12)",  border: "rgba(224,64,251,0.3)",  year: "2024 · World Record",          text: 'Authored "Students Rhythm" — a World Record-holding Tamil Poetry Book' },
  { icon: "🥇", color: "rgba(41,121,255,0.12)",  border: "rgba(41,121,255,0.3)",  year: "2022–2023 · Leadership",       text: "Received a Leadership Award for exemplary representation" },
  { icon: "📜", color: "rgba(0,229,255,0.10)",   border: "rgba(0,229,255,0.3)",   year: "2022–2023 · Language",         text: "Honored with a Proficiency in English and Tamil Award" },
  { icon: "⭐", color: "rgba(34,197,94,0.10)",   border: "rgba(34,197,94,0.3)",   year: "2019–2020 · Academic",         text: "Achieved 98% in SSLC Board Examinations" },
];

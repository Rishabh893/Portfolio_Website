export const profile = {
  name: "Rishabh Jangid",
  title: "Software Development Engineer Intern",
  email: "rishabhjangid89@gmail.com",
  phone: "+91 9928653757",
  linkedin: "https://linkedin.com/in/rishabhjangid",
  github: "https://github.com/Rishabh893",
  summary:
    "I build secure full-stack systems across authentication, encrypted data flows, AI workflow tooling, and REST API dashboards.",
};

export const stats = [
  ["2026", "B.Tech graduation"],
  ["2", "Internship roles"],
  ["20+", "Core technologies"],
] as const;

export const experiences = [
  {
    company: "Card Tree AI",
    role: "Software Development Engineer Intern",
    date: "Jan 2026 - Present",
    location: "Remote",
    mark: "CT",
    points: [
      "Engineered AES-based encryption for the full user onboarding pipeline, securing sensitive data at rest and in transit.",
      "Integrated OAuth 2.0 and SSO authentication, streamlining identity management and reducing login friction for 100+ users.",
      "Built AI workflow nodes including validated interview forms with structured CSV export and secure OAuth 2.0 Gmail integration.",
      "Designed REST API-powered analytics dashboards for an AI assistance module, tracking KPIs and improving user engagement visibility.",
    ],
  },
  {
    company: "SkillCraft Technology",
    role: "Security Intern",
    date: "Jun 2025 - Jul 2025",
    location: "Remote",
    mark: "SC",
    points: [
      "Implemented classical and modern cryptographic tools including Caesar Cipher and pixel-level image encryption in Python.",
      "Developed a password strength analyzer with regex pattern matching to enforce security best practices and policy compliance.",
    ],
  },
];

export const projects = [
  {
    title: "Secure File Sharing System",
    tag: "Next.js, JWT, Prisma, PostgreSQL, REST API",
    href: profile.github,
    description:
      "Architected a full-stack secure file sharing platform with JWT authentication, role-based access control, encrypted file storage, Prisma data modeling, and validation against SQL injection and XSS risks.",
  },
  {
    title: "VidVault",
    tag: "Node.js, Express.js, MongoDB, Cloudinary, Multer, MVC",
    href: profile.github,
    description:
      "Developed a scalable video content backend with MVC architecture, Cloudinary storage, JWT and bcrypt authentication, Multer uploads, modular routing, and reusable middleware.",
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "C++", "Python", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    label: "Backend & Databases",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "OAuth 2.0 / SSO",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Prisma ORM",
    ],
  },
  {
    label: "Tools & Concepts",
    items: [
      "Git",
      "GitHub",
      "Cloudinary",
      "Postman",
      "MVC Architecture",
      "Cryptography",
      "Secure Coding",
    ],
  },
];

export const education = {
  school: "GSFC University",
  degree: "B.Tech in Computer Science",
  date: "Aug 2022 - Jul 2026",
  location: "Gujarat, India",
  detail: "CGPA: 7.53",
};

export const marqueeSkills = skillGroups.flatMap((group) => group.items);

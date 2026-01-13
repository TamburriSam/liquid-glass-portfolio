import { ResumeData } from "@/types/resume";

export const RESUME_DATA: ResumeData = {
  profile: {
    name: "Samantha Tamburri",
    initials: "ST",
    title: "Full Stack Engineer",
    description: "Bridging the gap between ",
    highlight: "application architecture and physical systems.",
    avatarUrl: "",
  },
  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/TamburriSam",
      icon: "github",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/samanthatamburri",
      icon: "linkedin",
    },
    {
      platform: "Google Scholar",
      url: "https://scholar.google.com/citations?user=kbtp-UoAAAAJ&hl=en",
      icon: "google-scholar",
    },
  ],
  skills: [
    { name: "React / Next.js 15", level: 95 },
    { name: "TypeScript / JavaScript", level: 95 },
    { name: "Vue.js / Storybook", level: 90 },
    { name: "Tailwind / Design Systems", level: 85 },
    { name: "Node.js / Express", level: 85 },
    { name: "API Design (GraphQL/REST)", level: 85 },
    { name: "PostgreSQL / SQL", level: 80 },
    { name: "Systems (Niagara 4 / BACnet)", level: 85 },
    { name: "System Diagnostics", level: 90 },
  ],
  experience: [
    {
      role: "Controls Programmer",
      company: "Flash Fire Dynamics",
      time: "2025",
      desc: "Commissioned BAS systems across 10+ sites using Niagara 4 & Loytec. Optimized BACnet/IP network traffic and reduced commissioning time by ~20% via improved logic diagnostics.",
      stack: ["Niagara 4", "Modbus/BACnet", "VLANs", "IoT"],
    },
    {
      role: "Software Engineer",
      company: "Tattle",
      time: "2022 - 2025",
      desc: "Architected a reusable Vue.js component library (Storybook) and refactored core data fetching logic, significantly reducing server load and API latency for thousands of B2B users.",
      stack: ["Vue.js", "GraphQL", "Storybook", "Performance"],
    },
    {
      role: "Full Stack Developer",
      company: "Freelance",
      time: "2020 - 2024",
      desc: "Developed AI-powered educational platforms adopted by CUNY & SNHU. Managed full-stack deployment (Firebase/AWS) and database schema design for 500+ active students.",
      stack: ["React", "Firebase", "Node.js", "AI Integration"],
    },
  ],
  projects: [
    {
      title: "Interactive Portfolio",
      type: "Portfolio",
      status: "Live",
      desc: "Reactive visualization of application state management across UI, Network, and System layers.",
      link: "google.com",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=300&h=300&auto=format&fit=crop",
    },
    {
      title: "Word Into Idea",
      type: "EduTech",
      status: "Live",
      desc: "Educational platform scaling to 500+ active students. Grant-funded development focusing on personalized learning paths.",
      link: "https://lucky6-f3de1.web.app/",
      image:
        "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=300&h=300&auto=format&fit=crop",
    },
    {
      title: "Cognitive Mirror",
      type: "Experimental",
      status: "Concept",
      desc: "A digital reflection interface for self-guided cognitive analysis. Currently prototyping backend data models.",
      link: "https://cognitiveMirror.net",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=300&h=300&auto=format&fit=crop",
    },
  ],
  config: {
    terminal: {
      initialLines: [
        "> System initializing...",
        "> Protocol: HTTPS (Secure)",
        "> Access granted.",
        "> Welcome, Recruiter.",
      ],
      command: "sh ./contact",
      output: [
        "> Resolving mailto protocol...",
        "> Recipient: TamburriSam@gmail.com",
      ],
    },
    contact: {
      heading: "Let's Build.",
      subheading:
        "From scalable web apps to intelligent building systems—I'm ready to build it.",
      buttonText: "Get In Touch",
    },
  },
};

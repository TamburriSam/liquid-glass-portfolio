export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // 'github' | 'linkedin' | 'email'
}

export interface Skill {
  name: string;
  level: number;
}

export interface Experience {
  role: string;
  company: string;
  time: string;
  desc: string;
  stack: string[];
}

export interface Project {
  title: string;
  type: string;
  status: "Live" | "Beta" | "Dev" | "Concept";
  desc: string;
  link: string;
  image: string;
}

export interface ResumeData {
  profile: {
    name: string;
    initials: string;
    title: string;
    description: string;
    highlight: string;
    avatarUrl: string; // Placeholder or real URL
  };
  socials: SocialLink[];
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  config: {
    terminal: {
      initialLines: string[];
      command: string;
      output: string[];
    };
    contact: {
      heading: string;
      subheading: string;
      buttonText: string;
    };
  };
}

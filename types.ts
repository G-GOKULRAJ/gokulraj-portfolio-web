
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Design' | 'Tools';
  level: number; // 1-100
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  date: string;
  url: string;
}

export interface SiteConfig {
  profile: {
    name: string;
    title: string;
    bio: string;
    avatar: string;
    avatarAlt: string;
    location: string;
    email: string;
    resumeUrl: string;
    socials: {
      github: string;
      linkedin: string;
      twitter: string;
    };
  };
  seo: {
    defaultTitle: string;
    description: string;
    keywords: string[];
  };
  theme: {
    primaryColor: string;
    darkModeByDefault: boolean;
  };
  homeBackgroundImages: string[];
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  blogPosts: BlogPost[];
}

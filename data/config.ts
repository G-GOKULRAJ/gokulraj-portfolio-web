
import { SiteConfig } from '../types';

export const config: SiteConfig = {
  profile: {
    name: "Gokulraj",
    title: "Freelance Web Developer & SEO Expert",
    bio: "I’m Gokulraj, a freelance web developer learning and applying modern web development and basic SEO practices. I focus on creating clean, easy-to-use websites with proper structure and performance in mind. I enjoy learning new tools and improving my skills by building real projects. I work step by step, paying attention to details like layout, mobile compatibility, and page speed. My goal is to help individuals and small businesses create a simple online presence that works well and looks professional.",
    avatar: "https://i.postimg.cc/W3N3dz20/picofme-(1).png", 
    avatarAlt: "Gokulraj freelance web developer and SEO expert professional profile photo",
    location: "India",
    email: "gokulrajfl07@gmail.com",
    resumeUrl: "#",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    }
  },
  seo: {
    defaultTitle: "Gokulraj | Freelance Web Developer & SEO Expert",
    description: "Hi, I’m Gokulraj. I help small businesses build SEO-optimized websites that attract organic traffic from Google.",
    keywords: ["freelance web developer", "SEO expert", "small business websites", "Gokulraj"]
  },
  theme: {
    primaryColor: "#db2777", 
    darkModeByDefault: true
  },
  homeBackgroundImages: [
    "https://images.pexels.com/photos/986772/pexels-photo-986772.jpeg?auto=compress&cs=tinysrgb&w=1920&q=75&fm=webp", 
  ],
  projects: [
    {
      id: "1",
      title: "Personal Portfolio Website",
      description: "A simple responsive portfolio website I built to showcase my web development skills.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=75&w=800&fm=webp",
      imageAlt: "Modern responsive personal portfolio website layout showcase for freelance developers",
      tags: ["React", "Tailwind", "Responsive"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: "2",
      title: "Fictional Cafe Website",
      description: "A demo website for a small business, built with HTML, CSS, and basic SEO optimization.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=75&w=800&fm=webp",
      imageAlt: "Professional cafe business website design with modern UI and SEO optimization",
      tags: ["HTML", "CSS", "SEO"],
      liveUrl: "#",
      githubUrl: "#"
    }
  ],
  skills: [
    { name: "Web Development", category: "Frontend", level: 70 },
    { name: "Basic SEO", category: "Tools", level: 60 },
    { name: "Responsive Design", category: "Frontend", level: 80 },
    { name: "Performance Optimization", category: "Tools", level: 65 }
  ],
  experience: [
    {
      company: "Freelance",
      role: "Web Developer",
      period: "2023 - Present",
      description: "Building simple and effective websites for small businesses."
    }
  ],
  blogPosts: [
    {
      id: "1",
      title: "Why Your Small Business Needs a Website in 2024",
      description: "A professional website is more than just a digital business card. It's your most powerful marketing tool to build credibility and reach new customers.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=75&w=800&fm=webp",
      imageAlt: "Small business digital marketing growth and website credibility concept illustration",
      date: "Oct 24, 2023",
      url: "#"
    },
    {
      id: "2",
      title: "SEO Basics for Beginners",
      description: "Learn the fundamentals of Search Engine Optimization to help your website rank higher on Google and attract more organic traffic.",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=75&w=800&fm=webp",
      imageAlt: "Search engine optimization fundamentals and organic google search traffic guide",
      date: "Nov 12, 2023",
      url: "#"
    }
  ]
};

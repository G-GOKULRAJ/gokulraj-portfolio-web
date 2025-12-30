
import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, MapPin, CheckCircle2 } from 'lucide-react';
import { config } from '../data/config';
import SEO from '../components/SEO';

const About: React.FC = () => {
  const [isContentVisible, setIsContentVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const glowBorderClass = "border-2 border-white/20 shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_35px_rgba(236,72,153,0.5)] transition-all duration-500 hover:border-white/40";
  const entranceTransition = "transition-all duration-[700ms] ease-out";

  const skillsList = [
    "HTML5", "CSS", "JavaScript (Basics)", "React (Basics)", "Responsive Web Design", "Basic SEO", "Website Optimization"
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsContentVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <SEO title="About Me" description={`Learn more about ${config.profile.name} and my professional journey.`} />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Profile Card Section - 4 Columns for a more compact side profile */}
        <div className={`lg:col-span-4 space-y-6 ${entranceTransition} ${isContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="lg:sticky lg:top-24 space-y-6 flex flex-col items-center lg:items-start">
            {/* Reduced Animated Profile Photo Container */}
            <div className={`relative rounded-[2rem] overflow-hidden bg-black/40 backdrop-blur-xl w-full max-w-[280px] flex items-center justify-center p-4 animate-float animate-pulse-glow ${glowBorderClass}`}>
              <div className="aspect-square w-full relative group">
                {/* Subtle Inner Glow Sweep */}
                <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/0 via-white/5 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <img 
                  src={config.profile.avatar} 
                  alt={config.profile.avatarAlt} 
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-[0_8px_25px_rgba(0,0,0,0.5)]" 
                />
              </div>
            </div>
            
            {/* Identity Card */}
            <div className={`glass p-6 md:p-8 rounded-[2rem] ${glowBorderClass} text-center lg:text-left w-full max-w-[280px]`}>
              <h1 className="text-2xl md:text-3xl font-black tracking-tighter mb-4 bg-gradient-to-r from-white to-pink-500 bg-clip-text text-transparent">
                {config.profile.name.toUpperCase()}
              </h1>
              <div className="space-y-3 text-slate-300 font-medium">
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500">
                    <Briefcase size={14} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] leading-none text-white/90">{config.profile.title}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500">
                    <MapPin size={14} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">{config.profile.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative & Timeline - 8 Columns to fill the space better */}
        <div className="lg:col-span-8 space-y-10">
          {/* Narrative Card */}
          <section className={`glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 ${entranceTransition} ${isContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-pink-400 mb-8 px-2">My Narrative</h2>
            <div className="prose prose-invert max-w-none text-slate-300 text-lg leading-relaxed font-light space-y-6">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-pink-500 first-letter:mr-3 first-letter:float-left">
                {config.profile.bio}
              </p>
              <div className="relative p-6 bg-white/5 rounded-2xl border-l-4 border-pink-500">
                <p className="italic text-slate-400 text-base">
                  "I focus on building clean, easy-to-use websites with proper structure and performance in mind. My goal is to help individuals and small businesses create a professional online presence."
                </p>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className={`space-y-6 ${entranceTransition} delay-150 ${isContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-pink-400 px-2">Core Competencies</h2>
            <div className="glass p-8 md:p-10 rounded-[2.5rem] border border-white/10 hover:border-pink-500/30 transition-all">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-10">
                {skillsList.map((skill, index) => (
                  <div key={index} className="flex items-center gap-4 group">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-pink-500/10 transition-all">
                      <CheckCircle2 size={16} className="text-white/80 group-hover:text-pink-400" />
                    </div>
                    <span className="text-slate-200 text-sm font-semibold group-hover:text-white transition-colors">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Experience Section */}
          <section className={`space-y-8 ${entranceTransition} delay-300 ${isContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-pink-400 px-2">Professional Journey</h2>
            <div className="space-y-6">
              {config.experience.map((exp, idx) => (
                <div key={idx} className={`glass p-8 rounded-[2rem] border border-white/10 hover:border-pink-500/20 transition-all group`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-pink-400 transition-colors">{exp.role}</h3>
                      <p className="text-pink-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">{exp.company}</p>
                    </div>
                    <time className="w-fit px-4 py-1.5 rounded-full bg-white/5 text-[10px] font-black uppercase tracking-widest text-slate-400 border border-white/5 whitespace-nowrap">
                      {exp.period}
                    </time>
                  </div>
                  <p className="text-slate-400 leading-relaxed font-light text-base italic border-t border-white/5 pt-4">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;

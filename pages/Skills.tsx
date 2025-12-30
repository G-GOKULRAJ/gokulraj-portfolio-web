
import React, { useEffect, useRef, useState } from 'react';
import { config } from '../data/config';
import SEO from '../components/SEO';

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = Array.from(new Set(config.skills.map(s => s.category)));

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen font-poppins">
      <SEO title="Skills & Stack" description="My technical expertise and professional skill set." />
      
      <div className={`mb-20 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-pink-500 mb-6">Expertise</h2>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white leading-tight">
          Tools & <span className="text-pink-500">Technologies</span>.
        </h1>
        <p className="text-slate-400 max-w-2xl text-xl font-normal leading-relaxed">
          A comprehensive overview of the digital stack I use to create modern, high-performance web solutions.
        </p>
      </div>

      <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
        {categories.map((cat, catIndex) => {
          const catSkills = config.skills.filter(s => s.category === cat);
          
          return (
            <div 
              key={cat} 
              className={`space-y-10 glass p-10 md:p-12 rounded-[2.5rem] border border-white/5 transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${catIndex * 200}ms` }}
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="h-px w-8 bg-pink-500" />
                <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-white">{cat}</h2>
              </div>

              <div className="grid grid-cols-1 gap-10">
                {catSkills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-4">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <span className="text-lg font-bold text-white block">{skill.name}</span>
                        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Proficiency</span>
                      </div>
                      <span className="text-2xl font-black text-pink-500 opacity-80">{skill.level}%</span>
                    </div>

                    <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                      <div 
                        className="h-full bg-gradient-to-r from-pink-600 via-pink-400 to-white rounded-full transition-all duration-[1200ms] ease-out shadow-[0_0_20px_rgba(236,72,153,0.3)]"
                        style={{ 
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${(catIndex * 200) + (skillIndex * 100) + 400}ms`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className={`mt-24 glass p-12 md:p-16 rounded-[3rem] border border-white/10 transition-all duration-700 delay-500 relative overflow-hidden group ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-pink-500/10 blur-[100px] rounded-full" />
        <div className="max-w-4xl relative z-10">
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-white uppercase italic">Continuous Learning</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-[#CCCCCC] text-lg font-normal leading-relaxed">
            <p>I dedicate time daily to exploring emerging frameworks and refining my understanding of search engine algorithms.</p>
            <p>My philosophy centers on <strong>performance-first development</strong>. Every byte sent over the wire should provide value.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;


import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { config } from '../data/config';
import SEO from '../components/SEO';

const Projects: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto min-h-screen font-poppins">
      <SEO title="Portfolio" description="My Projects - Explore my latest web development projects." />
      
      <div className={`mb-16 text-center md:text-left transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">My Projects</h2>
        <p className="text-[#E5E7EB] max-w-2xl text-lg font-normal leading-relaxed">
          Here are some of my demo projects to showcase my web development skills.
        </p>
      </div>

      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
        {config.projects.map((project, index) => (
          <div 
            key={project.id} 
            className={`group flex flex-col bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 transition-all hover:border-pink-500/50 shadow-xl duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
            }`}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            {/* Reduced Image Size Container */}
            <div className="aspect-[16/10] max-h-52 overflow-hidden relative border-b border-white/5">
              <img 
                src={project.image} 
                alt={project.imageAlt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors shadow-inner" />
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-pink-500/10 border border-pink-500/20 text-[10px] font-bold uppercase tracking-widest rounded-full text-pink-400">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-pink-400 transition-colors">{project.title}</h3>
              <p className="text-[#E5E7EB] text-sm font-normal leading-relaxed flex-grow">{project.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={`mt-24 text-center p-12 bg-white/5 rounded-[2.5rem] backdrop-blur-md transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h3 className="text-2xl font-bold text-white mb-4">Interested in working together?</h3>
        <p className="text-[#E5E7EB] mb-8 font-normal">I'm currently available for freelance projects.</p>
        <Link to="/contact" className="inline-flex items-center px-8 py-4 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl transition-all hover:-translate-y-1 shadow-lg">
          Start a Project
          <ArrowRight className="ml-2" size={18} />
        </Link>
      </div>
    </div>
  );
};

export default Projects;

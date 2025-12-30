
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react';
import { config } from '../data/config';
import SEO from '../components/SEO';

const Blog: React.FC = () => {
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

  const entranceTransition = "transition-all duration-[700ms] ease-out";

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto min-h-screen font-poppins">
      <SEO title="Blog" description="Beginner-friendly tips and guides on web development and SEO." />
      
      {/* --- BACK LINK --- */}
      <div className={`mb-8 ${entranceTransition} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <Link to="/" className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.3em] text-pink-500 hover:text-white transition-colors">
          <ArrowLeft size={14} className="mr-2" />
          Back to Home
        </Link>
      </div>

      {/* --- SECTION HEADING --- */}
      <div className={`mb-16 text-center md:text-left ${entranceTransition} delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          Blog
        </h1>
        <p className="text-[#E5E7EB] max-w-2xl text-lg font-normal leading-relaxed">
          Here are some beginner-friendly tips and guides on web development and SEO.
        </p>
      </div>

      {/* --- BLOG GRID --- */}
      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {config.blogPosts.map((post, index) => (
          <article 
            key={post.id} 
            className={`group flex flex-col bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 shadow-xl ${entranceTransition} ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            } hover:border-pink-500/50 hover:-translate-y-2`}
            style={{ transitionDelay: `${index * 150 + 300}ms` }}
          >
            {/* Post Image */}
            <div className="aspect-[16/10] overflow-hidden relative">
              <img 
                src={post.image} 
                alt={post.imageAlt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            </div>

            {/* Content Area */}
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex items-center gap-2 mb-4 text-[10px] font-bold uppercase tracking-widest text-pink-400">
                <Calendar size={12} />
                {post.date}
              </div>
              
              <h2 className="text-xl font-bold mb-4 text-white group-hover:text-pink-400 transition-colors leading-tight">
                {post.title}
              </h2>
              
              <p className="text-[#CCCCCC] text-sm font-normal leading-relaxed mb-8 flex-grow">
                {post.description}
              </p>
              
              <div className="pt-6 border-t border-white/5">
                <a 
                  href={post.url} 
                  className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-white hover:text-pink-400 transition-colors"
                >
                  Read Full Post
                  <ArrowRight size={14} className="ml-2 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* --- BOTTOM BACK LINK --- */}
      <div className={`mt-20 text-center ${entranceTransition} delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <Link to="/" className="inline-flex items-center px-10 py-4 text-[10px] font-bold uppercase tracking-[0.3em] text-white border border-white/10 rounded-xl hover:bg-white/10 transition-all">
          <ArrowLeft size={14} className="mr-2" />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Blog;

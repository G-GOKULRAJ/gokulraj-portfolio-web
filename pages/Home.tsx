
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronUp, Rocket, ArrowRight } from 'lucide-react';
import { config } from '../data/config';
import SEO from '../components/SEO';

let introHasPlayedGlobally = false;

const Home: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [scrollOffset, setScrollOffset] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Cinematic Intro State Machine
  // steps: 0=idle, 1=3, 2=2, 3=1, 4=0, 5=launching, 6=completed
  const [introStep, setIntroStep] = useState(introHasPlayedGlobally ? 6 : 0);
  const [showWelcomeText, setShowWelcomeText] = useState(false);
  const [isHeroReady, setIsHeroReady] = useState(introHasPlayedGlobally);

  const sceneRefs = useRef<(HTMLElement | null)[]>([]);

  const skillsList = [
    "HTML5", "CSS", "JavaScript (Basics)", "React (Basics)", "Responsive Web Design", "Basic SEO", "Website Optimization"
  ];

  useEffect(() => {
    if (introHasPlayedGlobally) return;

    const timers: any[] = [];
    
    // Sequence Logic
    timers.push(setTimeout(() => setIntroStep(1), 500));  // 3
    timers.push(setTimeout(() => setIntroStep(2), 1200)); // 2
    timers.push(setTimeout(() => setIntroStep(3), 1900)); // 1
    timers.push(setTimeout(() => setIntroStep(4), 2600)); // 0
    timers.push(setTimeout(() => setIntroStep(5), 3200)); // Launch!
    
    // After Rocket is well off-screen
    timers.push(setTimeout(() => {
      setShowWelcomeText(true);
    }, 4500));

    // Final Reveal
    timers.push(setTimeout(() => {
      setIntroStep(6);
      setIsHeroReady(true);
      introHasPlayedGlobally = true;
    }, 5500));

    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrollOffset(currentScroll);
      setShowScrollTop(currentScroll > 500);
      
      // Safety: skip intro if user scrolls
      if (currentScroll > 50 && introStep < 6) {
        setIntroStep(6);
        setIsHeroReady(true);
        introHasPlayedGlobally = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -10% 0px"
    };

    const sceneObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scene-visible');
          entry.target.classList.remove('scene-hidden');
          sceneObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    sceneRefs.current.forEach(ref => {
      if (ref) sceneObserver.observe(ref);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      sceneObserver.disconnect();
    };
  }, [introStep]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');
    const form = e.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("https://formspree.io/f/mjgvevev", {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        setFormStatus('success');
        form.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  const addToRefs = (el: HTMLElement | null) => {
    if (el && !sceneRefs.current.includes(el)) {
      sceneRefs.current.push(el);
    }
  };

  return (
    <div className="relative min-h-screen text-white font-poppins">
      <SEO />
      
      {/* --- CINEMATIC ROCKET INTRO LAYER --- */}
      {introStep < 6 && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center pointer-events-none overflow-hidden h-screen w-full">
          {/* Rocket stays central during countdown, then launches */}
          <div className={`transition-all duration-300 ${introStep === 5 ? 'animate-rocket-launch' : ''}`}>
            <div className="relative p-6 sm:p-8 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)]">
              <Rocket size={80} className="text-white drop-shadow-[0_0_15px_rgba(236,72,153,0.6)]" />
            </div>
          </div>

          {/* Countdown Numbers */}
          <div className="absolute top-[60%] flex items-center justify-center h-24">
            {introStep === 1 && <span className="text-6xl sm:text-8xl font-black text-pink-500 animate-number-pop">3</span>}
            {introStep === 2 && <span className="text-6xl sm:text-8xl font-black text-pink-500 animate-number-pop">2</span>}
            {introStep === 3 && <span className="text-6xl sm:text-8xl font-black text-pink-500 animate-number-pop">1</span>}
            {introStep === 4 && <span className="text-6xl sm:text-8xl font-black text-white animate-number-pop">0</span>}
          </div>

          {/* Transition Welcome Text - Appears after launch */}
          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${showWelcomeText ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
             <h2 className="text-2xl sm:text-4xl font-extralight uppercase tracking-[0.5em] text-white/80">
               Welcome to My Profile
             </h2>
          </div>
        </div>
      )}

      {/* --- PAGE CONTENT --- */}
      <div className={`transition-opacity duration-[1500ms] ${isHeroReady ? 'opacity-100' : 'opacity-0'}`}>
        {/* --- HERO SCENE --- */}
        <section 
          className={`relative flex flex-col items-center justify-center min-h-[calc(100vh-96px)] text-center px-4 py-20 overflow-hidden scene-section ${isHeroReady ? 'scene-visible' : 'scene-hidden'}`}
          style={{ transform: `translateY(${scrollOffset * 0.15}px)` }}
        >
          <div className="absolute inset-0 bg-black/40 z-0"></div>
          <div className="relative z-10 max-w-5xl space-y-8 flex flex-col items-center">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] text-white tracking-tight">
              Freelance Web Developer <br className="hidden md:block" />
              & SEO Expert
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-slate-300 font-medium max-w-3xl leading-relaxed">
              Hi, I’m Gokulraj. I help small businesses build SEO-optimized websites that attract organic traffic from Google.
            </p>
            <div className="flex flex-wrap justify-center gap-8 pt-10">
              {/* VIEW PROJECTS BUTTON - No Arrow, No internal pink hover, Centered */}
              <div className="border-beam-container">
                <Link to="/projects" className="border-beam-content w-48 py-4 text-sm font-bold text-white bg-black rounded-[11px] transition-transform hover:scale-[1.05] active:scale-95 shadow-xl text-center flex items-center justify-center">
                  View Projects
                </Link>
              </div>
              
              {/* CONTACT ME BUTTON - No internal pink hover, Centered */}
              <div className="border-beam-container">
                <Link to="/contact" className="border-beam-content w-48 py-4 text-sm font-bold text-white bg-black rounded-[11px] transition-transform hover:scale-[1.05] active:scale-95 shadow-xl text-center flex items-center justify-center">
                  Contact Me
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* --- CONTENT SECTIONS --- */}
        <section ref={addToRefs} className="relative py-32 px-6 scene-section scene-hidden">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 text-center md:text-left">What I Do</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 hover:border-pink-500/20 transition-all">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">Web Development</h3>
                <p className="text-slate-300 leading-relaxed">Simple, clean, and responsive websites for small businesses.</p>
              </div>
              <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 hover:border-pink-500/20 transition-all">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">SEO Optimization</h3>
                <p className="text-slate-300 leading-relaxed">Modern practices to ensure Google understands and ranks your site.</p>
              </div>
            </div>
          </div>
        </section>

        <section ref={addToRefs} className="relative py-32 px-6 scene-section scene-hidden">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/[0.02] p-8 md:p-12 rounded-[2.5rem] border border-white/5">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">About Me</h2>
              <div className="max-w-3xl space-y-6 text-slate-300 text-lg leading-relaxed">
                <p>I focus on creating clean, easy-to-use websites with proper structure and performance in mind.</p>
                <p>I enjoy learning new tools and improving my skills by building real projects, paying attention to layout and mobile compatibility.</p>
              </div>
            </div>
          </div>
        </section>

        <section ref={addToRefs} className="relative py-32 px-6 scene-section scene-hidden">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">My Skills</h2>
            <div className="glass p-8 md:p-12 rounded-[2rem]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                {skillsList.map((skill, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <CheckCircle2 size={20} className="text-pink-500/80" />
                    <span className="text-slate-200 text-lg font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section ref={addToRefs} className="relative py-32 px-6 scene-section scene-hidden">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Featured Projects</h2>
            <p className="text-slate-400 mb-12 text-lg">A selection of my recent development work.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {config.projects.map((project) => (
                <div key={project.id} className="group bg-white/5 rounded-3xl overflow-hidden border border-white/10 transition-all hover:border-pink-500/40">
                  <div className="aspect-[16/10] max-h-52 overflow-hidden relative">
                    <img 
                      src={project.image} 
                      alt={project.imageAlt} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      loading="lazy" 
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-bold mb-3 text-white">{project.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section ref={addToRefs} className="relative py-32 px-6 scene-section scene-hidden">
          <div className="max-w-md mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12 text-center">Contact Me</h2>
            <div className="glass p-8 rounded-3xl shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-4">
                <input name="name" required placeholder="Name" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-pink-500 outline-none text-white text-sm" />
                <input name="email" type="email" required placeholder="Email" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-pink-500 outline-none text-white text-sm" />
                <textarea name="message" required rows={2} placeholder="Message" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-pink-500 outline-none text-white text-sm resize-none" />
                <button type="submit" disabled={formStatus === 'sending'} className="w-full py-4 bg-white text-black font-bold uppercase rounded-xl transition-all hover:bg-pink-600 hover:text-white flex items-center justify-center group disabled:opacity-50">
                  {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                  <ArrowRight size={14} className="ml-2 group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>

      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={`fixed bottom-8 right-8 w-12 h-12 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg transition-all duration-500 z-50 ${showScrollTop ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-50 pointer-events-none'}`}>
        <ChevronUp size={24} />
      </button>
    </div>
  );
};

export default Home;

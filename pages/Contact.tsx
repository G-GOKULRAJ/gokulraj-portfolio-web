
import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { config } from '../data/config';
import SEO from '../components/SEO';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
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

  return (
    <div ref={containerRef} className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto min-h-[60vh] font-poppins">
      <SEO title="Contact" description="Get in touch with me for collaborations or inquiries." />
      
      <div className={`mb-12 text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="text-[10px] font-bold uppercase tracking-[0.8em] text-pink-500 mb-4">Inquiry</h2>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white">Let's Talk.</h1>
        <p className="text-[#CCCCCC] max-w-xl mx-auto text-lg font-normal leading-relaxed">
          If you would like to discuss a project or need SEO improvements, I'm ready to help.
        </p>
      </div>

      <div className={`max-w-md mx-auto transition-all duration-700 delay-200 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {formStatus === 'error' && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-center">
            <p className="text-red-500 text-xs font-medium">Something went wrong. Please try again.</p>
          </div>
        )}

        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-1 block ml-1">Your Name</label>
              <input name="name" type="text" required placeholder="Gokulraj" className="w-full bg-black/50 border border-white/10 px-4 py-3 rounded-xl outline-none focus:border-pink-500 transition-colors text-white text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-1 block ml-1">Email Address</label>
              <input name="email" type="email" required placeholder="example@mail.com" className="w-full bg-black/50 border border-white/10 px-4 py-3 rounded-xl outline-none focus:border-pink-500 transition-colors text-white text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-1 block ml-1">Project Details</label>
              <textarea name="message" required rows={2} placeholder="Tell me about your website needs..." className="w-full bg-black/50 border border-white/10 px-4 py-3 rounded-xl outline-none focus:border-pink-500 transition-colors text-white resize-none text-sm" />
            </div>

            <div className="space-y-4">
              <button type="submit" disabled={formStatus === 'sending' || formStatus === 'success'} className="group relative inline-flex items-center justify-center w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-[0.4em] rounded-xl hover:bg-pink-600 hover:text-white transition-all shadow-xl disabled:opacity-50">
                {formStatus === 'sending' ? 'Sending...' : (
                  <>Send Message<ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
              {formStatus === 'success' && (
                <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center gap-3">
                  <CheckCircle2 size={16} className="text-green-500" />
                  <p className="text-green-500 text-xs font-semibold">Message sent successfully!</p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

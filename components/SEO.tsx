
import React, { useEffect } from 'react';
import { config } from '../data/config';

interface SEOProps {
  title?: string;
  description?: string;
}

const SEO: React.FC<SEOProps> = ({ title, description }) => {
  useEffect(() => {
    document.title = title ? `${title} | ${config.profile.name}` : config.seo.defaultTitle;
    
    // In a real Next.js app we'd handle meta tags here via Head, 
    // but in a SPA we can manually update descriptions if needed.
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description || config.seo.description);
    }
  }, [title, description]);

  return null;
};

export default SEO;

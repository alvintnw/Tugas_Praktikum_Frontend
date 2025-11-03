'use client';
import React, { useEffect } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title = 'Portfolio' }) => {
  useEffect(() => {
    const createParticles = () => {
      const container = document.querySelector('.particles-container');
      if (!container) return;

      // Clear existing particles
      const existingParticles = container.querySelectorAll('.particle');
      existingParticles.forEach(particle => particle.remove());

      for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = `${Math.random() * 80 + 30}px`;
        particle.style.height = particle.style.width;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.opacity = `${Math.random() * 0.2 + 0.1}`;
        particle.style.background = `rgba(59, 130, 246, ${Math.random() * 0.3 + 0.1})`;
        container.appendChild(particle);
      }
    };

    createParticles();
  }, []);

  return (
    <div className="particles-container min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50">
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default Layout;
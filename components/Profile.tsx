'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';

interface ProfileProps {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
}

const Profile: React.FC<ProfileProps> = ({
  name,
  title,
  description,
  imageUrl
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '3+', label: 'Years Experience' },
    { number: '100%', label: 'Client Satisfaction' },
  ];

  return (
    <section id="profile" className="min-h-screen flex items-center justify-center pt-20 pb-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Profile Image with Animation */}
          <div className="lg:w-2/5 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-full blue-gradient p-2 floating">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white/80">
                  <Image
                    src={imageUrl || "/profile-placeholder.jpg"}
                    alt={name}
                    width={320}
                    height={320}
                    className="w-full h-full object-cover hover-lift"
                    priority
                  />
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-sky-300 rounded-full opacity-40 floating" style={{ animationDelay: '2s' }}></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-300 rounded-full opacity-50 floating" style={{ animationDelay: '3s' }}></div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="lg:w-3/5 text-center lg:text-left">
            <div className={`transition-all duration-1000 ${isVisible ? 'slide-in' : 'opacity-0 translate-y-10'}`}>
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-800 mb-4">
                Hello, I'm <span className="gradient-text">{name}</span>
              </h1>
              
              <h2 className="text-2xl lg:text-3xl text-blue-600 mb-6 font-semibold">
                {title}
              </h2>
              
              <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
                {description}
              </p>

              {/* Animated Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                {stats.map((stat, index) => (
                  <div 
                    key={stat.label}
                    className="glass-effect rounded-2xl p-6 text-center hover-lift border border-blue-100"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className="text-2xl font-bold text-blue-600 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-slate-600 text-sm font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="group relative blue-gradient text-white px-8 py-4 rounded-full font-semibold hover-lift overflow-hidden shadow-lg">
                  <span className="relative z-10">Download CV</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                
                <button className="group relative border-2 border-blue-500 text-blue-600 px-8 py-4 rounded-full font-semibold hover-lift overflow-hidden bg-white/80">
                  <span className="relative z-10">Contact Me</span>
                  <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </button>
              </div>

              {/* Social Links */}
              <div className="flex justify-center lg:justify-start gap-4 mt-8">
                {['github', 'linkedin', 'twitter', 'instagram'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-12 h-12 glass-effect rounded-full flex items-center justify-center text-blue-600 hover:text-blue-500 hover-lift transition-all duration-300 border border-blue-100"
                    title={social}
                  >
                    <span className="font-semibold text-sm">{social[0].toUpperCase()}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
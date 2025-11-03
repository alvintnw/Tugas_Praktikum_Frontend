'use client';
import React from 'react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        { name: "React", level: 90 },
        { name: "Next.js", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "Tailwind CSS", level: 95 }
      ]
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", level: 75 },
        { name: "Express", level: 70 },
        { name: "MongoDB", level: 65 },
        { name: "PostgreSQL", level: 60 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-4">
          Skills & <span className="gradient-text">Technologies</span>
        </h2>
        <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
          Here are the technologies I work with to bring ideas to life
        </p>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={category.category}
              className="glass-effect rounded-2xl p-8 hover-lift border border-blue-100"
            >
              <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-slate-700 mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-blue-600 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-blue-100 rounded-full h-3 overflow-hidden">
                      <div 
                        className="blue-gradient h-3 rounded-full transition-all duration-1000"
                        style={{ 
                          width: '0%',
                          animation: `widthExpand 1s ${index * 0.2}s forwards`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes widthExpand {
          to {
            width: var(--skill-level);
          }
        }
        ${skillCategories.flatMap(category => 
          category.skills.map((skill, index) => `
            div:nth-child(${index + 1}) div div {
              --skill-level: ${skill.level}%;
            }
          `)
        ).join('')}
      `}</style>
    </section>
  );
};

export default Skills;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { ACHIEVEMENTS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#111] text-[#F5F2EB] relative overflow-hidden">
      
      {/* Intro */}
      <div className="py-32 px-6 md:px-12 max-w-[1800px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-start border-b border-[#333] pb-20 mb-20">
            <div className="lg:w-1/2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#666] mb-8 block">Profile</span>
                <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] text-[#E5E5E5]">
                    Engineering <br/> <span className="text-[#444]">Intelligence.</span>
                </h2>
            </div>
            <div className="lg:w-1/2 flex flex-col justify-end">
                <p className="text-xl md:text-2xl text-[#999] font-light leading-relaxed mb-8">
                    I operate at the intersection of Data Science and Full-Stack Engineering. My work transforms raw data into interactive, intelligent web experiences.
                </p>
                <p className="text-lg text-[#666] font-light leading-relaxed">
                    Winner of the CodeFiesta 4.0 Hackathon. Certified across AI, Automation, and Cybersecurity. I don't just build websites; I build systems that think.
                </p>
            </div>
        </div>

        {/* Compact Experience Section - Terminal Style */}
        <div className="mb-32 max-w-4xl">
             <div className="flex items-end justify-between mb-8">
                <h3 className="text-2xl font-mono text-[#F5F2EB] uppercase tracking-wider">Experience Log</h3>
             </div>

             <div className="group relative bg-[#0A0A0A] border border-[#333] hover:border-[#F5F2EB]/50 transition-colors duration-300">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#333] group-hover:bg-cyan-500 transition-colors duration-300"></div>
                <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h4 className="text-xl font-bold text-[#F5F2EB]">Vidhema Solutions</h4>
                            <span className="px-2 py-0.5 bg-[#333] text-[10px] text-[#AAA] font-mono uppercase rounded">Trainee</span>
                        </div>
                        <p className="text-sm text-[#888] font-mono">Full Stack MERN Architecture & API Security</p>
                    </div>
                    <div className="text-right">
                        <span className="text-xs font-mono text-[#666] block">Jun 2025 - Aug 2025</span>
                        <span className="text-xs text-[#444] block">Jaipur, India</span>
                    </div>
                </div>
                
                {/* Expandable details on hover or kept subtle */}
                <div className="px-6 pb-6 md:px-8 md:pb-8 h-0 overflow-hidden group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-[#999] font-light text-sm leading-relaxed border-t border-[#222] pt-4 mt-2">
                        Architected full-stack MERN applications with a focus on security and scalability. Designed REST APIs, implemented JWT authentication, and optimized MongoDB aggregations for high-performance dashboards.
                    </p>
                </div>
             </div>
        </div>

        {/* Achievements Grid */}
        <div>
             <div className="flex items-end justify-between mb-12">
                <h3 className="text-3xl font-serif text-[#F5F2EB]">Honors & Certifications</h3>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
                {ACHIEVEMENTS.map((item) => (
                    <div key={item.id} className="bg-[#1A1A1A] aspect-[4/3] relative group overflow-hidden cursor-crosshair">
                        <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-opacity duration-500 grayscale"
                        />
                        <div className="absolute inset-0 p-8 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <span className="text-[10px] font-bold uppercase tracking-widest border border-[#444] px-2 py-1 text-[#888]">{item.type}</span>
                                <span className="text-[10px] font-mono text-[#666]">{item.date}</span>
                            </div>
                            <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <h4 className="text-xl font-serif text-[#F5F2EB] mb-2">{item.title}</h4>
                                <p className="text-xs text-[#888] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    {item.issuer}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
             </div>
        </div>

      </div>
    </section>
  );
};

export default About;


/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../constants';

const Skills: React.FC = () => {
    const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

    return (
        <section className="bg-[#0A0A0A] py-32 overflow-hidden cursor-default relative">
            <div className="max-w-[1800px] mx-auto px-6">
                <div className="mb-16">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#666] mb-4 block">System Capabilities</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-[#F5F2EB]">Technical Arsenal</h2>
                </div>

                <div className="flex flex-col">
                    {SKILL_CATEGORIES.map((cat) => (
                        <div 
                            key={cat.id}
                            className="relative border-t border-[#333] last:border-b group"
                            onMouseEnter={() => setHoveredCategory(cat.id)}
                            onMouseLeave={() => setHoveredCategory(null)}
                        >
                            <div className="relative z-10 py-12 flex flex-col md:flex-row items-baseline justify-between transition-all duration-300 group-hover:pl-8">
                                {/* Category Title with Glitch Effect on Hover */}
                                <h3 className={`text-5xl md:text-8xl font-black uppercase tracking-tighter transition-colors duration-300
                                    ${hoveredCategory === cat.id ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600' : 'text-[#333]'}
                                `}>
                                    {cat.title}
                                </h3>
                                
                                {/* Static count for layout balance */}
                                <span className="text-[#333] font-mono text-sm hidden md:block">
                                    0{cat.skills.length} MODULES
                                </span>
                            </div>

                            {/* Kinetic Marquee - Visible on Hover */}
                            <div 
                                className={`absolute inset-0 bg-[#111] flex items-center overflow-hidden transition-opacity duration-300
                                ${hoveredCategory === cat.id ? 'opacity-100' : 'opacity-0 pointer-events-none'}
                                `}
                            >
                                <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
                                    {/* Double the list for seamless loop */}
                                    {[...cat.skills, ...cat.skills, ...cat.skills].map((skill, i) => (
                                        <div key={i} className="flex items-center gap-4">
                                            <span className="text-2xl md:text-4xl font-mono text-[#F5F2EB] font-bold">
                                                {skill}
                                            </span>
                                            <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-r from-[#111] via-transparent to-[#111] pointer-events-none"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 20s linear infinite;
                }
                /* Speed up on hover slightly for intensity */
                .group:hover .animate-marquee {
                    animation-duration: 15s;
                }
            `}</style>
        </section>
    );
};

export default Skills;

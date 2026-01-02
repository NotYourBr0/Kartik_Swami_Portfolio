
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';

const SLIDES = [
    {
        id: 1,
        title: "ANALYSIS",
        subtitle: "Data & Insights",
        img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1400",
        desc: "Extracting meaning from chaos."
    },
    {
        id: 2,
        title: "ENGINEERING",
        subtitle: "Full Stack Architecture",
        img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1400",
        desc: "Building robust digital ecosystems."
    },
    {
        id: 3,
        title: "INTELLIGENCE",
        subtitle: "Machine Learning",
        img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1400",
        desc: "Automating the future."
    },
    {
        id: 4,
        title: "CREATION",
        subtitle: "Interface Design",
        img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1400",
        desc: "Crafting intuitive experiences."
    }
];

const Hero: React.FC = () => {
  const [activeId, setActiveId] = useState<number>(2); // Default open slide

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
        const headerOffset = 85;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#0A0A0A] flex flex-col md:flex-row">
      
      {/* Interactive Accordion */}
      {SLIDES.map((slide) => (
        <div 
            key={slide.id}
            onMouseEnter={() => setActiveId(slide.id)}
            className={`relative h-full transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden border-r border-white/5 last:border-r-0 cursor-none group
                ${activeId === slide.id ? 'flex-[3] grayscale-0' : 'flex-1 grayscale opacity-50 hover:opacity-100'}
            `}
        >
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
                <img 
                    src={slide.img} 
                    alt={slide.title} 
                    className={`w-full h-full object-cover transition-transform duration-1000 ${activeId === slide.id ? 'scale-110' : 'scale-100'}`}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
            </div>

            {/* Content Label */}
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col justify-end items-start bg-gradient-to-t from-black/90 via-black/50 to-transparent h-1/2">
                
                {/* Vertical Text for Inactive State (Desktop) */}
                <div className={`absolute bottom-12 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 origin-bottom-left -rotate-90 md:rotate-0 transition-opacity duration-500
                    ${activeId === slide.id ? 'opacity-0' : 'opacity-100'}
                `}>
                     <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/80 whitespace-nowrap">{slide.title}</span>
                </div>

                {/* Expanded Content */}
                <div className={`transition-all duration-500 transform ${activeId === slide.id ? 'translate-y-0 opacity-100 delay-100' : 'translate-y-8 opacity-0'}`}>
                    <span className="text-[#A8A29E] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">{slide.subtitle}</span>
                    <h2 className="text-4xl md:text-6xl font-serif text-[#F5F2EB] mb-4 leading-none">{slide.title}</h2>
                    <p className="text-[#F5F2EB]/80 font-light max-w-md hidden md:block">{slide.desc}</p>
                </div>
            </div>
        </div>
      ))}

      {/* Overlay Title (Absolute Center) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none mix-blend-difference text-center w-full">
         <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif tracking-tighter text-white opacity-80">
            KARTIK SWAMI
         </h1>
      </div>

       {/* Scroll Indicator */}
       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce pointer-events-auto">
            <a href="#work" onClick={(e) => handleNavClick(e, 'work')} className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors">
                <span className="text-[10px] uppercase tracking-widest">Explore</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
            </a>
        </div>
    </section>
  );
};

export default Hero;

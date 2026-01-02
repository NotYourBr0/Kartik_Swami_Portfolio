
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { ACHIEVEMENTS } from '../constants';

const Journal: React.FC = () => {
  return (
    <section id="achievements" className="bg-[#F5F2EB] py-32 px-6 md:px-12">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 pb-8 border-b border-[#D6D1C7]">
            <div>
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-4">Recognition</span>
                <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26]">Certifications & Awards</h2>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ACHIEVEMENTS.map((item) => (
                <div key={item.id} className="group cursor-default flex flex-col text-left">
                    <div className="w-full aspect-[4/3] overflow-hidden mb-6 bg-[#EBE7DE] relative">
                        <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                        />
                         <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#2C2A26]">
                            {item.type}
                        </div>
                    </div>
                    <div className="flex flex-col flex-1 text-left">
                        <span className="text-xs font-medium uppercase tracking-widest text-[#A8A29E] mb-2">{item.issuer} • {item.date}</span>
                        <h3 className="text-xl font-serif text-[#2C2A26] mb-3 leading-tight">{item.title}</h3>
                        <p className="text-[#5D5A53] font-light leading-relaxed text-sm">{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Journal;

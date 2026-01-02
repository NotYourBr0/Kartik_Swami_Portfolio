
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { EMAIL, LINKEDIN, GITHUB } from '../constants';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  return (
    <footer id="contact" className="bg-[#EBE7DE] pt-24 pb-12 px-6 text-[#5D5A53]">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        
        <div className="md:col-span-5">
          <h4 className="text-3xl font-serif text-[#2C2A26] mb-8">Let's build something sensible.</h4>
          <p className="max-w-md font-light leading-relaxed mb-8">
            I am always open to discussing product design work or partnership opportunities.
          </p>
          <a href={`mailto:${EMAIL}`} className="text-xl font-serif text-[#2C2A26] underline underline-offset-4 hover:opacity-70 transition-opacity">
            {EMAIL}
          </a>
        </div>

        <div className="md:col-span-3 md:col-start-7">
          <h4 className="font-bold text-[#2C2A26] mb-6 tracking-wide text-xs uppercase">Sitemap</h4>
          <ul className="space-y-4 font-light text-sm">
            <li><a href="#work" onClick={(e) => onLinkClick(e, 'work')} className="hover:text-[#2C2A26] transition-colors">Selected Work</a></li>
            <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#2C2A26] transition-colors">Experience</a></li>
            <li><a href="#achievements" onClick={(e) => onLinkClick(e, 'achievements')} className="hover:text-[#2C2A26] transition-colors">Achievements</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-3">
          <h4 className="font-bold text-[#2C2A26] mb-6 tracking-wide text-xs uppercase">Social</h4>
          <ul className="space-y-4 font-light text-sm">
            <li><a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-[#2C2A26] transition-colors">LinkedIn</a></li>
            <li><a href={GITHUB} target="_blank" rel="noreferrer" className="hover:text-[#2C2A26] transition-colors">GitHub</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto mt-20 pt-8 border-t border-[#D6D1C7] flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-widest opacity-60">
        <p>&copy; 2025 Kartik Swami</p>
        <p>Designed with Intent</p>
      </div>
    </footer>
  );
};

export default Footer;

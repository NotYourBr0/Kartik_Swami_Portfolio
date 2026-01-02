
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  // Determine text color based on state
  const textColorClass = (scrolled || mobileMenuOpen) ? 'text-[#2C2A26]' : 'text-[#F5F2EB] mix-blend-difference';
  const navBgClass = (scrolled || mobileMenuOpen) ? 'bg-[#F5F2EB]/95 backdrop-blur-md shadow-sm' : 'bg-transparent';

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out py-6 ${navBgClass}`}
      >
        <div className="max-w-[1800px] mx-auto px-8 flex items-center justify-end md:justify-center">
          
          {/* Center Links - Desktop */}
          <div className={`hidden md:flex items-center gap-16 text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-500 ${textColorClass}`}>
            <a href="#work" onClick={(e) => handleLinkClick(e, 'work')} className="hover:opacity-50 transition-opacity relative group">
              Work
            </a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:opacity-50 transition-opacity relative group">
              About
            </a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:opacity-50 transition-opacity relative group">
              Contact
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className={`flex md:hidden z-50 relative transition-colors duration-500 ${textColorClass}`}>
            <button 
              className="focus:outline-none p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
               {mobileMenuOpen ? (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                 </svg>
               )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#F5F2EB] z-40 flex flex-col justify-center items-center transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-10 pointer-events-none'
      }`}>
          <div className="flex flex-col items-center space-y-8 text-2xl font-serif text-[#2C2A26]">
            <a href="#work" onClick={(e) => handleLinkClick(e, 'work')} className="hover:opacity-50 transition-opacity">Work</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:opacity-50 transition-opacity">About</a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:opacity-50 transition-opacity">Contact</a>
          </div>
      </div>
    </>
  );
};

export default Navbar;


/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') || 
          target.closest('button') ||
          target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null;

  return (
    <div 
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{ 
            transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            opacity: isVisible ? 1 : 0 
        }}
    >
        {/* Center Crosshair */}
        <div 
            className={`absolute top-0 left-0 transition-all duration-200 ease-out`}
        >
            <div className={`w-0.5 h-4 bg-white absolute -top-2 left-0 transition-transform duration-300 ${isHovering ? 'rotate-90 scale-0' : 'rotate-0'}`} />
            <div className={`w-4 h-0.5 bg-white absolute top-0 -left-2 transition-transform duration-300 ${isHovering ? 'rotate-90 scale-0' : 'rotate-0'}`} />
        </div>

        {/* Outer Brackets (appear on hover) */}
        <div 
            className={`absolute border border-white transition-all duration-300 ease-out`}
            style={{
                width: isHovering ? '40px' : '0px',
                height: isHovering ? '40px' : '0px',
                top: isHovering ? '-20px' : '0px',
                left: isHovering ? '-20px' : '0px',
                opacity: isHovering ? 1 : 0,
                transform: isClicking ? 'scale(0.8)' : 'scale(1)',
                borderWidth: '1px'
            }}
        >
            {/* Corner Accents */}
            <div className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t-2 border-l-2 border-white"></div>
            <div className="absolute -top-[1px] -right-[1px] w-2 h-2 border-t-2 border-r-2 border-white"></div>
            <div className="absolute -bottom-[1px] -left-[1px] w-2 h-2 border-b-2 border-l-2 border-white"></div>
            <div className="absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b-2 border-r-2 border-white"></div>
        </div>
    </div>
  );
};

export default CustomCursor;

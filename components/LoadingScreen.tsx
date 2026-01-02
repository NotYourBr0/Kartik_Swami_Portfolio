
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useEffect, useState } from 'react';

const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800); // Wait for exit animation
          }, 200);
          return 100;
        }
        // Random increment for realistic feel
        return prev + Math.floor(Math.random() * 10) + 1;
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  const displayProgress = Math.min(progress, 100);

  return (
    <div className={`fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center transition-transform duration-700 cubic-bezier(0.76, 0, 0.24, 1) ${isExiting ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="w-full max-w-md px-8 relative">
            <div className="flex justify-between items-end mb-4">
                <span className="text-[#F5F2EB] font-mono text-xs uppercase tracking-widest">System Boot</span>
                <span className="text-[#F5F2EB] font-mono text-4xl font-light">{displayProgress}%</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full h-[1px] bg-[#333] relative overflow-hidden">
                <div 
                    className="absolute top-0 left-0 h-full bg-[#F5F2EB] transition-all duration-300 ease-out"
                    style={{ width: `${displayProgress}%` }}
                ></div>
            </div>

            <div className="mt-2 flex justify-between text-[#666] font-mono text-[10px] uppercase tracking-wider">
                <span>Loading Assets</span>
                <span>v2.5.0</span>
            </div>
        </div>
    </div>
  );
};

export default LoadingScreen;

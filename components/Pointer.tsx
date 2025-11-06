
import React from 'react';

export const Pointer: React.FC = () => {
  return (
    <div 
      className="absolute top-[3%] sm:top-[2%] md:top-[1%] left-1/2 transform -translate-x-1/2 z-20"
      style={{ width: 'clamp(20px, 5vw, 40px)', height: 'clamp(30px, 7.5vw, 60px)'}} // Responsive size
    >
      <svg viewBox="0 0 50 75" className="w-full h-full" preserveAspectRatio="xMidYMin meet">
        <defs>
            <filter id="pointerGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
                <feFlood floodColor="#FF33CC" result="floodColor" />
                <feComposite in="floodColor" in2="blur" operator="in" result="glow" />
                <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
        <polygon 
            points="25,0 0,50 50,50" 
            className="fill-pink-500"
            stroke="#FF00FF" 
            strokeWidth="3"
            filter="url(#pointerGlow)"
        />
        <circle cx="25" cy="40" r="4" className="fill-white" />
      </svg>
    </div>
  );
};

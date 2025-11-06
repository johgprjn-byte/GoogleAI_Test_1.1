
import React from 'react';

interface FireworksOverlayProps {
  isActive: boolean;
}

const FIREWORK_COLORS = ['#00FFFF', '#FF00FF', '#FF33CC', '#FFFF00', '#00FF00', '#FF9900']; // Cyan, Magenta, Pink, Yellow, Green, Orange
const NUM_FIREWORKS = 20; // Number of fireworks bursts

export const FireworksOverlay: React.FC<FireworksOverlayProps> = ({ isActive }) => {
  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {Array.from({ length: NUM_FIREWORKS }).map((_, i) => {
        const color = FIREWORK_COLORS[i % FIREWORK_COLORS.length];
        const duration = Math.random() * 1.5 + 0.8; // 0.8s to 2.3s
        const delay = Math.random() * 1.5; // up to 1.5s delay
        const size = Math.random() * 80 + 40; // 40px to 120px wide burst
        
        // Random horizontal and vertical position
        // Ensure fireworks burst mostly in the upper 2/3 of the screen for better visibility
        const topPosition = Math.random() * 70; // 0% to 70% from top
        const leftPosition = Math.random() * 90 + 5; // 5% to 95% from left to avoid edges

        return (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${leftPosition}%`,
              top: `${topPosition}%`,
              width: `${size}px`,
              height: `${size}px`,
              background: `radial-gradient(circle, ${color}99 0%, ${color}55 30%, transparent 70%)`,
              animation: `firework-burst ${duration}s ease-out ${delay}s forwards`,
              boxShadow: `0 0 10px ${color}, 0 0 20px ${color}, 0 0 30px ${color}55`, // Extra glow
              opacity: 0, // Start transparent, animation handles fade in/out
            }}
          />
        );
      })}
    </div>
  );
};

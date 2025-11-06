
import React from 'react';
import { NEON_TEXT_STYLES, SEGMENT_COLORS } from '../constants';

interface SegmentData {
  text: string;
  color: string;
}

interface WheelProps {
  segments: SegmentData[];
  rotation: number;
  spinDuration: number; // in ms
}

export const Wheel: React.FC<WheelProps> = ({ segments, rotation, spinDuration }) => {
  const numSegments = segments.length;
  if (numSegments === 0) return null;

  const anglePerSegment = 360 / numSegments;
  const radius = 200; // SVG units, viewBox is 500x500
  const center = 250; // SVG units

  const getCoordinatesForPercent = (percent: number, currentRadius: number) => {
    const x = center + currentRadius * Math.cos(2 * Math.PI * percent);
    const y = center + currentRadius * Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  return (
    <svg 
      viewBox="0 0 500 500" 
      className="w-full h-full drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]"
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: `transform ${spinDuration}ms cubic-bezier(0.25, 0.1, 0.25, 1)`, // ease-out-quint
      }}
    >
      <defs>
        <radialGradient id="metallicGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" stopColor="#888899" />
          <stop offset="30%" stopColor="#CCCCCC" />
          <stop offset="60%" stopColor="#AAAABB" /> {/* Corrected typo 'situaciones' to valid hex or color name */}
          <stop offset="100%" stopColor="#555566" />
        </radialGradient>
         <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <g>
        {segments.map((segment, i) => {
          const startAngle = (i * anglePerSegment) * (Math.PI / 180); // radians
          const endAngle = ((i + 1) * anglePerSegment) * (Math.PI / 180); // radians

          const x1 = center + radius * Math.cos(startAngle);
          const y1 = center + radius * Math.sin(startAngle);
          const x2 = center + radius * Math.cos(endAngle);
          const y2 = center + radius * Math.sin(endAngle);

          const largeArcFlag = anglePerSegment > 180 ? 1 : 0;

          const pathData = [
            `M ${center},${center}`, // Move to center
            `L ${x1},${y1}`,         // Line to first point on arc
            `A ${radius},${radius} 0 ${largeArcFlag} 1 ${x2},${y2}`, // Arc to second point
            'Z', // Close path (line back to center)
          ].join(' ');

          // Text positioning
          const midAngleDeg = i * anglePerSegment + anglePerSegment / 2;
          const midAngleRad = midAngleDeg * (Math.PI / 180);
          const textRadius = radius * 0.7;
          const textX = center + textRadius * Math.cos(midAngleRad);
          const textY = center + textRadius * Math.sin(midAngleRad);
          
          // Determine text color based on segment background for contrast
          // This is a simple heuristic; more sophisticated contrast checking might be needed for arbitrary colors.
          // Given the specific neon colors, white or a light variant should generally work.
          const isDarkColor = segment.color.includes('6A0DAD') || segment.color.includes('purple'); // Example for purple
          const textColorClass = isDarkColor ? NEON_TEXT_STYLES.cyanText : NEON_TEXT_STYLES.whiteTextStrong;


          return (
            <g key={i}>
              <path d={pathData} fill={segment.color} stroke="#1a052a" strokeWidth="2" />
              <text
                x={textX}
                y={textY}
                transform={`rotate(${midAngleDeg + 90}, ${textX}, ${textY})`} // Rotate text to be upright relative to segment
                textAnchor="middle"
                dominantBaseline="central"
                className={`font-mono text-xl lg:text-2xl font-bold fill-current ${textColorClass} pointer-events-none`}
              >
                {segment.text}
              </text>
            </g>
          );
        })}
      </g>
      <circle cx={center} cy={center} r={radius * 0.25} fill="url(#metallicGradient)" stroke="#333" strokeWidth="3" />
       <circle cx={center} cy={center} r={radius * 0.25} fill="transparent" strokeWidth="5" stroke={SEGMENT_COLORS[2 % SEGMENT_COLORS.length]} filter="url(#neonGlow)" /> {/* Added modulo length for safety */}
    </svg>
  );
};

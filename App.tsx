
import React, { useState, useCallback, useEffect } from 'react';
import { Wheel } from './components/Wheel';
import { Pointer } from './components/Pointer';
import { TaskDisplay } from './components/TaskDisplay';
import { FireworksOverlay } from './components/FireworksOverlay';
import { TASKS, SEGMENT_COLORS, NEON_TEXT_STYLES } from './constants';

const App: React.FC = () => {
  const [rotation, setRotation] = useState<number>(0);
  const [spinDuration, setSpinDuration] = useState<number>(0); // ms
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [showFireworks, setShowFireworks] = useState<boolean>(false);

  const totalSegments = TASKS.length;

  const handleSpin = useCallback(() => {
    if (isSpinning) return;

    setIsSpinning(true);
    setSelectedTask(null);
    setShowFireworks(false);
    
    const duration = 7000; // 7 seconds for spin animation
    setSpinDuration(duration);

    const winningSegmentIndex = Math.floor(Math.random() * totalSegments);
    const anglePerSegment = 360 / totalSegments;

    // Calculate the target angle for the middle of the winning segment to align with the pointer (top)
    // SVG rotation: positive is clockwise. Pointer is at 0 degrees (top of the SVG viewbox).
    // Segment i (0-indexed) covers angles [i * anglePerSegment, (i+1) * anglePerSegment].
    // Middle of segment i is (i + 0.5) * anglePerSegment.
    // To bring this to the top (0 deg), wheel needs to rotate by - (middle_angle).
    // Let's adjust so the start of the segment aligns with pointer. Pointer points to middle of segment visually.
    // So targetAngle is the rotation needed to bring the *start* of the segment under the pointer (which is 0deg or 360deg).
    // The pointer effectively indicates the segment that just passed the 0 degree mark (top).
    // The "winning" angle is the one that positions the pointer in the middle of the target segment.
    // Rotation = -(segment_index * angle_per_segment) - (angle_per_segment / 2)
    const targetMiddleOffset = (winningSegmentIndex + 0.5) * anglePerSegment;
    
    // Calculate the final rotation value.
    // It must be greater than current rotation to ensure continuous forward spin.
    // Add multiple full spins.
    const numExtraSpins = 5 + Math.floor(Math.random() * 3); // 5 to 7 full spins

    // Calculate new rotation:
    // Start with current rotation, remove its fractional part (keep full spins)
    // Add new full spins
    // Add the offset to align the target segment
    // Target rotation based on aligning the middle of the segment to the top.
    // The target angle (relative to 0) for the middle of the segment to be at the top is:
    // -(winningSegmentIndex * anglePerSegment + anglePerSegment / 2)
    const baseTargetAngle = - (winningSegmentIndex * anglePerSegment + anglePerSegment / 2);

    let newRotation = baseTargetAngle;
    // Ensure newRotation is significantly larger than current rotation to make it spin multiple times forward
    newRotation += (numExtraSpins + Math.floor(rotation/360) +1) * 360; 
    // Ensure it's always increasing substantially
     if (newRotation <= rotation) {
        newRotation += (numExtraSpins + 1) * 360;
    }


    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setSelectedTask(TASKS[winningSegmentIndex]);
      setShowFireworks(true);
      setTimeout(() => setShowFireworks(false), 4500); // Fireworks duration
    }, duration);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSpinning, rotation, totalSegments]);

  // Preload images or any other one-time setup
  useEffect(() => {
    // For example, if there were images to preload for segments
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 text-white flex flex-col items-center justify-center p-4 overflow-hidden relative selection:bg-pink-500 selection:text-white">
      <header className="mb-8 text-center">
        <h1 className={`text-5xl font-bold ${NEON_TEXT_STYLES.pink} tracking-wider`}>
          Колесо Удачи
        </h1>
        <p className={`mt-2 text-lg ${NEON_TEXT_STYLES.cyan}`}>Киберпанк Издание</p>
      </header>

      <div className="relative flex flex-col items-center justify-center w-full max-w-lg md:max-w-xl lg:max-w-2xl aspect-square">
        <Pointer />
        <Wheel
          segments={TASKS.map((task, index) => ({
            text: (index + 1).toString(), // Display numbers 1-31
            color: SEGMENT_COLORS[index % SEGMENT_COLORS.length],
          }))}
          rotation={rotation}
          spinDuration={spinDuration}
        />
      </div>

      <div className="mt-8 text-center min-h-[100px] w-full max-w-2xl">
        {selectedTask && !isSpinning && (
          <TaskDisplay taskText={selectedTask} />
        )}
        {isSpinning && (
           <p className={`text-2xl animate-pulse ${NEON_TEXT_STYLES.purple}`}>Вращение...</p>
        )}
      </div>
      
      <button
        onClick={handleSpin}
        disabled={isSpinning}
        className={`mt-8 px-10 py-5 text-xl font-bold rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-opacity-50
          ${isSpinning 
            ? 'bg-gray-700 text-gray-400 cursor-not-allowed border-2 border-gray-600' 
            : `bg-pink-600 ${NEON_TEXT_STYLES.pinkText} hover:bg-pink-700 border-2 border-pink-400 focus:ring-pink-500`}
          [text-shadow:0_0_5px_#fff,0_0_8px_#fff,0_0_10px_#FF33CC,0_0_12px_#FF33CC]`}
      >
        {isSpinning ? 'Крутится...' : 'Запустить'}
      </button>

      <FireworksOverlay isActive={showFireworks} />
      
      <footer className={`absolute bottom-4 text-xs ${NEON_TEXT_STYLES.baseAlpha}`}>
        Создано с любовью и неончиками
      </footer>
    </div>
  );
};

export default App;

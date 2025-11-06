
import React from 'react';
import { NEON_TEXT_STYLES } from '../constants';

interface TaskDisplayProps {
  taskText: string;
}

export const TaskDisplay: React.FC<TaskDisplayProps> = ({ taskText }) => {
  return (
    <div className={`p-6 bg-black bg-opacity-50 rounded-lg shadow-2xl border-2 border-purple-500 ${NEON_TEXT_STYLES.glowPurple}`}>
      <p className={`text-2xl md:text-3xl font-semibold text-center break-words ${NEON_TEXT_STYLES.purpleText}`}>
        {taskText}
      </p>
    </div>
  );
};

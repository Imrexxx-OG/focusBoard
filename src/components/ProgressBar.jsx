import React from 'react';

const ProgressBar = ({ completedTasks, totalTasks }) => {
  const percentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="progress-container" role="progressbar" aria-valuenow={percentage} aria-valuemin="0" aria-valuemax="100">
      <div 
        className="progress-fill" 
        style={{ width: `${percentage}%` }}
        aria-label={`Progress: ${Math.round(percentage)}% complete`}
      />
    </div>
  );
};

export default ProgressBar;
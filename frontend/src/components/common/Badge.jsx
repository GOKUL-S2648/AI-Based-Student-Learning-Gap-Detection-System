import React from 'react';

export const LevelBadge = ({ level, size = 'md' }) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs font-bold',
    md: 'px-2.5 py-1 text-xs font-bold',
    lg: 'px-3 py-1.5 text-sm font-extrabold',
  };

  const styleMap = {
    Strong: 'bg-emerald-100 text-emerald-800 border border-emerald-300',
    Moderate: 'bg-blue-100 text-blue-800 border border-blue-300',
    Weak: 'bg-amber-100 text-amber-800 border border-amber-300',
    Critical: 'bg-rose-100 text-rose-800 border border-rose-300',
  };

  const iconMap = {
    Strong: '✓',
    Moderate: '●',
    Weak: '⚠',
    Critical: '🔴',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full whitespace-nowrap ${sizeClasses[size]} ${styleMap[level] || styleMap.Weak}`}
    >
      <span className="text-[10px] leading-none">{iconMap[level] || '●'}</span>
      <span>{level}</span>
    </span>
  );
};

export const DifficultyBadge = ({ difficulty }) => {
  let label = 'Medium';
  if (typeof difficulty === 'number') {
    label = difficulty >= 0.75 ? 'Hard' : difficulty >= 0.45 ? 'Medium' : 'Easy';
  } else {
    label = difficulty || 'Medium';
  }

  const styles = {
    Easy: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    Medium: 'bg-amber-100 text-amber-800 border-amber-300',
    Hard: 'bg-rose-100 text-rose-800 border-rose-300',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold border ${styles[label] || styles.Medium}`}>
      {label}
    </span>
  );
};

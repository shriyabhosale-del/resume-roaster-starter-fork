// ScoreCircle.jsx
import React from 'react';

export default function ScoreCircle({ score = 0 }) {
  const safeScore = Math.max(0, Math.min(100, Number(score)));
  const color = safeScore >= 80 ? '#10b981' : safeScore >= 60 ? '#f59e0b' : '#ef4444';
  return (
    <div className="flex h-28 w-28 items-center justify-center rounded-full" style={{ background: `conic-gradient(${color} ${safeScore * 3.6}deg, #e2e8f0 0deg)` }}>
      <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-white"><span className="text-3xl font-black text-slate-900">{safeScore}</span></div>
    </div>
  );
}

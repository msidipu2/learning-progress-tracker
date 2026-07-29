import React, { useEffect, useState } from 'react';
import { Flame, Trophy, CheckCircle2, Calendar } from 'lucide-react';
import { api } from '../api/apiClient';

interface HeatmapDay {
  date: string;
  count: number;
  level: number;
}

export const Heatmap: React.FC = () => {
  const [heatmapData, setHeatmapData] = useState<HeatmapDay[]>([]);
  const [stats, setStats] = useState({
    currentStreak: 5,
    longestStreak: 14,
    totalCompleted: 24,
  });

  useEffect(() => {
    // Generate 365 days mock fallback
    const generateFallback = (): HeatmapDay[] => {
      const days: HeatmapDay[] = [];
      const today = new Date();
      for (let i = 364; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const dStr = d.toISOString().split('T')[0];
        const isRecent = i < 30;
        const count: number = isRecent ? (i % 3 === 0 ? 4 : i % 5 === 0 ? 2 : i % 2 === 0 ? 1 : 0) : 0;
        let level = 0;
        if (count >= 4) level = 4;
        else if (count === 3) level = 3;
        else if (count === 2) level = 2;
        else if (count === 1) level = 1;

        days.push({
          date: dStr,
          count,
          level,
        });
      }
      return days;
    };

    api.getHeatmap().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setHeatmapData(data);
      } else {
        setHeatmapData(generateFallback());
      }
    });
  }, []);

  const getColorClass = (level: number) => {
    switch (level) {
      case 4:
        return 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]';
      case 3:
        return 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]';
      case 2:
        return 'bg-emerald-700';
      case 1:
        return 'bg-emerald-900/80';
      default:
        return 'bg-[#03141B] border border-[#093B4B]';
    }
  };

  return (
    <div className="bg-[#062C38] border border-[#093B4B] rounded-2xl p-5 shadow-xl backdrop-blur-md mb-8">
      {/* Header & Stats Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-[#093B4B]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-xl">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 text-base">Daily Activity & Contribution Heatmap</h3>
            <p className="text-xs text-slate-300">Track your consistent learning streak across 365 days</p>
          </div>
        </div>

        {/* Stats Pills */}
        <div className="flex items-center gap-3 overflow-x-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 border border-amber-500/40 text-amber-300 rounded-xl text-xs font-bold shrink-0">
            <Flame className="w-4 h-4 fill-amber-400" />
            <span>{stats.currentStreak} Day Streak</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/20 border border-purple-500/40 text-purple-300 rounded-xl text-xs font-bold shrink-0">
            <Trophy className="w-4 h-4" />
            <span>Best: {stats.longestStreak} Days</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-teal-500/20 border border-teal-500/40 text-teal-300 rounded-xl text-xs font-bold shrink-0">
            <CheckCircle2 className="w-4 h-4" />
            <span>{stats.totalCompleted} Topics Done</span>
          </div>
        </div>
      </div>

      {/* Heatmap Grid Matrix */}
      <div className="overflow-x-auto pb-2 scrollbar-none">
        <div className="flex gap-1.5 min-w-[700px]">
          {Array.from({ length: 52 }).map((_, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-1.5">
              {Array.from({ length: 7 }).map((_, dayIdx) => {
                const itemIdx = weekIdx * 7 + dayIdx;
                const day = heatmapData[itemIdx] || { date: '', count: 0, level: 0 };
                return (
                  <div
                    key={dayIdx}
                    className={`w-3 h-3 rounded-xs transition-transform hover:scale-125 cursor-pointer ${getColorClass(
                      day.level
                    )}`}
                    title={`${day.date || 'Day'}: ${day.count} topic completions`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend Footer */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-4 pt-3 border-t border-[#093B4B]">
        <span>365 days of learning activity</span>
        <div className="flex items-center gap-2">
          <span>Less</span>
          <div className="w-2.5 h-2.5 rounded-xs bg-[#03141B] border border-[#093B4B]" />
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-900" />
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-700" />
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-500" />
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-400" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
};

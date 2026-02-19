import React from 'react';
import { useAgent } from '../context/AgentContext';

const ScoreBreakdown = () => {
    const { runData } = useAgent();

    if (!runData) return null;

    const { base, bonus, penalty, total } = runData.score;
    const maxScore = 110; // 100 base + 10 bonus
    const percentage = Math.min((total / maxScore) * 100, 100);

    return (
        <div className="glass-card mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="flex items-center gap-2 text-xl font-semibold mb-6 text-indigo-300">
                <span className="text-2xl">3.</span> Score Breakdown
            </h2>

            <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1 w-full space-y-4">
                    <div className="flex justify-between items-center p-3 bg-slate-800/30 rounded-lg">
                        <span className="text-slate-400">Base Score</span>
                        <span className="font-mono font-bold text-white">{base}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800/30 rounded-lg">
                        <span className="text-emerald-400">Speed Bonus (&lt; 5 mins)</span>
                        <span className="font-mono font-bold text-emerald-400">+{bonus}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800/30 rounded-lg">
                        <span className="text-red-400">Efficiency Penalty (&gt; 20 commits)</span>
                        <span className="font-mono font-bold text-red-400">{penalty}</span>
                    </div>
                </div>

                <div className="flex-1 w-full flex flex-col items-center justify-center p-6 bg-slate-900/40 rounded-xl border border-slate-700/50">
                    <span className="text-sm text-slate-400 uppercase tracking-widest mb-2">Final Score</span>
                    <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-tr from-indigo-400 to-cyan-300">
                        {total}
                    </span>

                    {/* Visual Progress Bar */}
                    <div className="w-full mt-6 h-4 bg-slate-800 rounded-full overflow-hidden relative">
                        <div
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-1000 ease-out"
                            style={{ width: `${percentage}%` }}
                        />
                    </div>
                    <div className="w-full flex justify-between text-xs text-slate-500 mt-2">
                        <span>0</span>
                        <span>{maxScore}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScoreBreakdown;

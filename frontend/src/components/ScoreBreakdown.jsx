import React from 'react';
import { useAgent } from '../context/AgentContext';
import { Gauge } from 'lucide-react';

const ScoreBreakdown = () => {
    const { runData } = useAgent();

    if (!runData) return null;

    const { base, bonus, penalty, total } = runData.score;
    const maxScore = 110;

    // Circular Progress Calc
    const radius = 88;
    const circumference = 2 * Math.PI * radius; // approx 552.9
    const percentage = Math.min(total / maxScore, 1);
    const dashOffset = circumference * (1 - percentage);

    return (
        <div className="glass-panel p-6 rounded-xl animate-entry" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2 mb-6">
                <Gauge className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-white">Score Breakdown</h3>
            </div>

            <div className="flex flex-col items-center justify-center mb-8 relative">
                <div className="relative flex items-center justify-center">
                    {/* SVG Circle Chart */}
                    <svg className="w-48 h-48 transform -rotate-90">
                        <circle
                            className="text-slate-800"
                            cx="96" cy="96" r={radius}
                            fill="transparent"
                            stroke="currentColor"
                            strokeWidth="12"
                        ></circle>
                        <circle
                            className="text-primary transition-all duration-1000 ease-out"
                            cx="96" cy="96" r={radius}
                            fill="transparent"
                            stroke="currentColor"
                            strokeDasharray={circumference}
                            strokeDashoffset={dashOffset}
                            strokeWidth="12"
                            strokeLinecap="round"
                        ></circle>
                    </svg>
                    <div className="absolute flex flex-col items-center">
                        <span className="text-4xl font-black text-white tracking-tighter">{total}</span>
                        <span className="text-xs font-bold text-slate-500 tracking-widest uppercase">/ {maxScore} Total</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-3 rounded-lg bg-slate-900/40 border border-white/5">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Base</p>
                    <p className="text-white font-bold">{base}</p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-[10px] font-bold text-primary uppercase mb-1">Bonus</p>
                    <p className="text-primary font-bold">+{bonus}</p>
                </div>
                <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/10">
                    <p className="text-[10px] font-bold text-red-500/80 uppercase mb-1">Penalty</p>
                    <p className="text-red-500 font-bold">{penalty}</p>
                </div>
            </div>
        </div>
    );
};

export default ScoreBreakdown;

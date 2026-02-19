import React from 'react';
import { useAgent } from '../context/AgentContext';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

const Timeline = () => {
    const { runData } = useAgent();

    if (!runData) return null;

    return (
        <div className="glass-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h2 className="flex items-center gap-2 text-xl font-semibold mb-6 text-indigo-300">
                <span className="text-2xl">5.</span> CI/CD Status Timeline
            </h2>

            <div className="relative border-l-2 border-slate-700 ml-3 space-y-8 pl-8 py-2">
                {runData.timeline.map((item, index) => (
                    <div key={item.id} className="relative group">
                        {/* Timeline Dot */}
                        <div className={`absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-slate-900 ${item.status === 'PASSED' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]'
                            }`} />

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition-colors">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h4 className="font-bold text-white">Iteration {item.iteration}</h4>
                                    {/* Pass/Fail Badge */}
                                    <span className={`text-xs px-2 py-0.5 rounded font-bold border ${item.status === 'PASSED'
                                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                            : 'bg-red-500/10 text-red-500 border-red-500/20'
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-400">
                                    {item.status === 'PASSED' ? 'Pipeline Succeeded' : 'Pipeline Failed - Retrying...'}
                                </p>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-slate-500 mt-2 sm:mt-0 font-mono bg-slate-900/50 px-2 py-1 rounded">
                                <Clock className="w-3 h-3" />
                                {item.time}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Timeline;

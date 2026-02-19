import React from 'react';
import { useAgent } from '../context/AgentContext';
import { Activity, Check, Loader2 } from 'lucide-react';

const Timeline = () => {
    const { runData, isRunning } = useAgent();

    if (!runData && !isRunning) return null; // Or empty state

    const timelineData = runData ? runData.timeline : [
        { id: 1, iteration: 'Initializing', status: 'IN_PROGRESS', time: '--:--' }
    ];

    return (
        <div className="glass-panel p-6 rounded-xl overflow-hidden animate-entry" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2 mb-8">
                <Activity className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-white">CI/CD Timeline</h3>
            </div>

            <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-800">
                {timelineData.map((item, index) => {
                    const isPassed = item.status === 'PASSED';
                    const isRunningStep = item.status === 'IN_PROGRESS';

                    return (
                        <div key={item.id || index} className="relative animate-entry" style={{ animationDelay: `${0.1 * index}s` }}>
                            {/* Dot */}
                            <div className={`absolute -left-8 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 bg-slate-900
                                ${isPassed ? 'border-green-500 neon-glow-green' : isRunningStep ? 'border-primary neon-glow-primary' : 'border-red-500 neon-glow-red'}
                            `}>
                                {isPassed ? (
                                    <Check className="w-3 h-3 text-green-500 font-bold" />
                                ) : isRunningStep ? (
                                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                ) : (
                                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                )}
                            </div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className={`text-sm font-bold ${isPassed ? 'text-white' : isRunningStep ? 'text-primary' : 'text-slate-300'}`}>
                                        {item.iteration ? `Iteration ${item.iteration}` : 'System Check'}
                                    </h4>
                                    <p className="text-xs text-slate-400">
                                        {isPassed ? 'Successfully completed phase.' : 'Processing pipeline stages...'}
                                    </p>
                                </div>
                                <span className={`text-[10px] font-mono ${isPassed ? 'text-slate-500' : 'text-primary font-bold'}`}>
                                    {item.time}
                                </span>
                            </div>
                        </div>
                    );
                })}

                {/* Simulated 'Next Step' ghost if running */}
                {isRunning && (
                    <div className="relative opacity-40">
                        <div className="absolute -left-8 top-1 w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center z-10">
                            <div className="w-1.5 h-1.5 bg-slate-600 rounded-full"></div>
                        </div>
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="text-sm font-bold text-slate-300">Pending Actions</h4>
                                <p className="text-xs text-slate-500">Waiting for current phase...</p>
                            </div>
                            <span className="text-[10px] font-mono text-slate-600">--:--</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Timeline;

import React from 'react';
import { useAgent } from '../context/AgentContext';
import { BarChart2 } from 'lucide-react';

const RunSummary = () => {
    const { runData, isRunning } = useAgent();

    if (!runData && !isRunning) return null;

    // Placeholder data if running but not done, or use real data
    const displayData = runData || {
        timeTaken: '--:--',
        totalFailures: 0,
        totalFixes: 0,
        status: 'SCANNING'
    };

    return (
        <div className="glass-panel p-6 rounded-xl animate-entry" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <BarChart2 className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-white">Run Summary</h3>
                </div>
                {displayData.status && (
                    <span className="px-2 py-1 rounded bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-tight border border-green-500/20">
                        Active
                    </span>
                )}
            </div>

            <div className="space-y-5">
                <div className="flex justify-between items-end border-b border-white/5 pb-3">
                    <span className="text-slate-400 text-sm">Execution Time</span>
                    <span className="text-white font-mono font-medium">{displayData.timeTaken}</span>
                </div>
                <div className="flex justify-between items-end border-b border-white/5 pb-3">
                    <span className="text-slate-400 text-sm">Total Failures</span>
                    <span className="text-red-500 font-mono font-bold text-lg">{displayData.totalFailures}</span>
                </div>
                <div className="flex justify-between items-end border-b border-white/5 pb-3">
                    <span className="text-slate-400 text-sm">Automated Fixes</span>
                    <span className="text-green-500 font-mono font-bold text-lg">{displayData.totalFixes}</span>
                </div>
                <div className="flex justify-between items-end">
                    <span className="text-slate-400 text-sm">Agent Status</span>
                    <div className="flex items-center gap-2 text-primary">
                        {isRunning ? (
                            <>
                                <span className="text-sm font-bold uppercase tracking-widest animate-pulse">Scanning</span>
                                <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
                            </>
                        ) : (
                            <span className={`text-sm font-bold uppercase tracking-widest ${displayData.status === 'PASSED' ? 'text-green-500' : 'text-primary'}`}>
                                {displayData.status}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RunSummary;

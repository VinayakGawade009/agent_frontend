import React from 'react';
import { useAgent } from '../context/AgentContext';
import { GitBranch, Clock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import clsx from 'clsx';

const RunSummary = () => {
    const { runData, isRunning } = useAgent();

    if (!runData && !isRunning) return null;

    // Show skeleton or loading state could be here, but we hide untill complete for now 
    // or show partial data if we had real-time updates.
    // For this mock, we only show when runData is available.
    if (!runData) return null;

    return (
        <div className="glass-card mb-8 animate-fade-in bg-gradient-to-br from-slate-800/40 to-slate-900/40">
            <h2 className="flex items-center gap-2 text-xl font-semibold mb-6 text-indigo-300">
                <span className="text-2xl">2.</span> Run Summary
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="flex flex-col gap-1">
                        <span className="text-slate-400 text-sm">Repository URL</span>
                        <span className="font-mono text-indigo-200 truncate">{runData.repoUrl}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-slate-400 text-sm">Team Name</span>
                            <span className="font-medium text-white">{runData.teamName}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-slate-400 text-sm">Team Leader</span>
                            <span className="font-medium text-white">{runData.leaderName}</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1 p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                        <span className="text-slate-400 text-xs uppercase tracking-wider flex items-center gap-1">
                            <GitBranch className="w-3 h-3" /> Created Branch
                        </span>
                        <span className="font-mono text-emerald-400 text-sm break-all font-bold">
                            {runData.branchName}
                        </span>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass-panel p-4 rounded-xl flex flex-col items-center justify-center text-center">
                            <span className="text-3xl font-bold text-red-400 mb-1">{runData.totalFailures}</span>
                            <span className="text-xs text-red-200/70 uppercase">Failures Detected</span>
                        </div>
                        <div className="glass-panel p-4 rounded-xl flex flex-col items-center justify-center text-center">
                            <span className="text-3xl font-bold text-emerald-400 mb-1">{runData.totalFixes}</span>
                            <span className="text-xs text-emerald-200/70 uppercase">Fixes Applied</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-900/30 rounded-xl border border-slate-700">
                        <div className="flex items-center gap-3">
                            <Clock className="w-5 h-5 text-indigo-400" />
                            <div>
                                <span className="block text-xs text-slate-400">Total Time</span>
                                <span className="font-mono font-bold">{runData.timeTaken}</span>
                            </div>
                        </div>

                        <div className={clsx(
                            "px-4 py-2 rounded-full font-bold text-sm border flex items-center gap-2",
                            runData.status === 'PASSED'
                                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                                : "bg-red-500/20 text-red-400 border-red-500/30"
                        )}>
                            {runData.status === 'PASSED' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                            {runData.status}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RunSummary;

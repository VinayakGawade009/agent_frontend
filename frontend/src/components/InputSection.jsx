import React from 'react';
import { useAgent } from '../context/AgentContext';
import { Settings, Play, Loader2 } from 'lucide-react';
import clsx from 'clsx';

const InputSection = () => {
    const {
        repoUrl, setRepoUrl,
        teamName, setTeamName,
        leaderName, setLeaderName,
        runAgentAnalytics,
        isRunning,
        runComplete
    } = useAgent();

    const handleRun = () => {
        if (!repoUrl || !teamName || !leaderName) return;
        runAgentAnalytics();
    };

    return (
        <div className="glass-panel p-6 rounded-xl animate-entry" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-2 mb-6">
                <Settings className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-white">Input Configuration</h3>
            </div>

            <div className="space-y-4">
                <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Repository URL</label>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="https://github.com/vortex-labs/core-engine"
                        value={repoUrl}
                        onChange={(e) => setRepoUrl(e.target.value)}
                        disabled={isRunning || runComplete}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Team Name</label>
                        <select
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors appearance-none"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            disabled={isRunning || runComplete}
                        >
                            <option value="">Select Team</option>
                            <option value="Vortex Alpha">Vortex Alpha</option>
                            <option value="Omega Fleet">Omega Fleet</option>
                            <option value="RIFT Organisers">RIFT Organisers</option>
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Leader</label>
                        <div className="flex items-center gap-2 bg-slate-900/50 border border-white/10 rounded-lg py-2 px-3">
                            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-[10px] text-primary font-bold">
                                {leaderName ? leaderName.charAt(0).toUpperCase() : 'JD'}
                            </div>
                            <input
                                type="text"
                                className="bg-transparent border-none p-0 text-sm text-slate-200 focus:ring-0 w-full placeholder-slate-500"
                                placeholder="J. Doe"
                                value={leaderName}
                                onChange={(e) => setLeaderName(e.target.value)}
                                disabled={isRunning || runComplete}
                            />
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleRun}
                    disabled={isRunning || !repoUrl || !teamName || !leaderName}
                    className={clsx(
                        "w-full py-3 bg-gradient-to-r from-primary to-[#3b82f6] text-white rounded-lg font-bold text-sm uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-2 neon-glow-primary shadow-lg mt-2",
                        isRunning && "opacity-80 cursor-wait"
                    )}
                >
                    {isRunning ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>PROCESSING...</span>
                        </>
                    ) : runComplete ? (
                        <span>ANALYSIS COMPLETE</span>
                    ) : (
                        <>
                            <Play className="w-5 h-5 fill-current" />
                            <span>RUN AGENT</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default InputSection;

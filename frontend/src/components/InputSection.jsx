import React from 'react';
import { useAgent } from '../context/AgentContext';
import { Play, Loader2, Github, Users, User } from 'lucide-react';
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
        <div className="glass-card mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h2 className="flex items-center gap-2 text-xl font-semibold mb-6 text-indigo-300">
                <span className="text-2xl">1.</span> Input Configuration
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-400">GitHub Repository URL</label>
                    <div className="relative">
                        <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            className="input-field pl-10"
                            placeholder="https://github.com/..."
                            value={repoUrl}
                            onChange={(e) => setRepoUrl(e.target.value)}
                            disabled={isRunning || runComplete}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-400">Team Name</label>
                    <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            className="input-field pl-10"
                            placeholder="e.g., RIFT ORGANISERS"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            disabled={isRunning || runComplete}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-400">Team Leader Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            className="input-field pl-10"
                            placeholder="e.g., Saiyam Kumar"
                            value={leaderName}
                            onChange={(e) => setLeaderName(e.target.value)}
                            disabled={isRunning || runComplete}
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={handleRun}
                    disabled={isRunning || !repoUrl || !teamName || !leaderName}
                    className={clsx(
                        "btn-primary w-full md:w-auto min-w-[160px] justify-center",
                        isRunning && "bg-slate-700 cursor-wait opacity-80"
                    )}
                >
                    {isRunning ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Running Agent...
                        </>
                    ) : runComplete ? (
                        "Analysis Complete"
                    ) : (
                        <>
                            <Play className="w-5 h-5 fill-current" />
                            Analyze Repository
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default InputSection;

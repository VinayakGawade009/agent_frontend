import React from 'react';
import { useAgent } from '../context/AgentContext';
import { Wrench, Download, FileText, GitCommit, Check } from 'lucide-react';

const FixesTable = () => {
    const { runData } = useAgent();

    if (!runData) return null;

    return (
        <div className="glass-panel rounded-xl overflow-hidden animate-entry" style={{ animationDelay: '0.5s' }}>
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-white">Fixes Applied</h3>
                </div>
                <button className="text-primary text-xs font-bold hover:underline flex items-center gap-1">
                    Download Log
                    <Download className="w-4 h-4" />
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-white/5">
                        <tr>
                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">File</th>
                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Bug Type</th>
                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Line</th>
                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Commit</th>
                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {runData.fixes.map((fix, index) => (
                            <tr key={index} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-4 h-4 text-slate-500" />
                                        <span className="text-sm font-mono text-slate-200">{fix.file}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-0.5 rounded-full bg-slate-700/50 text-slate-300 text-[10px] font-bold uppercase border border-slate-600">
                                        {fix.bugType}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm font-mono text-slate-400">{fix.line}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500">
                                        <GitCommit className="w-3 h-3" />
                                        {fix.commit.substring(0, 7)}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-green-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 neon-glow-green"></div>
                                        <span className="text-xs font-bold">Fixed</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-4 bg-white/5 border-t border-white/5 flex justify-center">
                <button className="text-xs font-bold text-slate-500 hover:text-white transition-colors">
                    View All Fixes
                </button>
            </div>
        </div>
    );
};

export default FixesTable;

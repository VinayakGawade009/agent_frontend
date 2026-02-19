import React from 'react';
import { useAgent } from '../context/AgentContext';
import { Check, X } from 'lucide-react';

const FixesTable = () => {
    const { runData } = useAgent();

    if (!runData) return null;

    return (
        <div className="glass-card mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h2 className="flex items-center gap-2 text-xl font-semibold mb-6 text-indigo-300">
                <span className="text-2xl">4.</span> Fixes Applied
            </h2>

            <div className="overflow-x-auto rounded-lg border border-slate-700/50">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-800/80 text-slate-300 text-sm uppercase tracking-wider">
                            <th className="p-4 font-semibold">File</th>
                            <th className="p-4 font-semibold">Bug Type</th>
                            <th className="p-4 font-semibold">Line Number</th>
                            <th className="p-4 font-semibold">Commit Message</th>
                            <th className="p-4 font-semibold text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/50 bg-slate-900/20">
                        {runData.fixes.map((fix) => (
                            <tr key={fix.id} className="hover:bg-slate-800/30 transition-colors">
                                <td className="p-4 font-mono text-sm text-indigo-200">{fix.file}</td>
                                <td className="p-4">
                                    <span className="px-2 py-1 rounded text-xs font-bold bg-slate-700 text-slate-200">
                                        {fix.bugType}
                                    </span>
                                </td>
                                <td className="p-4 font-mono text-sm text-slate-400">{fix.line}</td>
                                <td className="p-4 text-sm text-slate-300">
                                    {/* Formatted to look like the commit msg in requirements if needed, or just the msg */}
                                    {fix.commit}
                                </td>
                                <td className="p-4 text-center">
                                    <div className="flex justify-center">
                                        {fix.status === 'FIXED' ? (
                                            <span className="flex items-center gap-1 text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full text-xs">
                                                <Check className="w-3 h-3" /> Fixed
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-red-400 font-bold bg-red-500/10 px-3 py-1 rounded-full text-xs">
                                                <X className="w-3 h-3" /> Failed
                                            </span>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Test Case Exact Match Output Visualization (as per "Test Case Matching" req) */}
            <div className="mt-6 p-4 bg-slate-950 rounded-lg font-mono text-sm border-l-4 border-indigo-500">
                <h3 className="text-indigo-400 mb-2 font-bold text-xs uppercase tracking-widest">Test Case Output Log</h3>
                <ul className="space-y-1 text-slate-300">
                    {runData.fixes.map(fix => (
                        <li key={fix.id}>
                            <span className="text-yellow-400">{fix.bugType} error</span> in {fix.file} line {fix.line} → Fix: {fix.msg}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default FixesTable;

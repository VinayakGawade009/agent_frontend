import React from 'react';
import { Search, Plus, Zap } from 'lucide-react';

const Layout = ({ children }) => {
    return (
        <div className="bg-background-dark text-slate-100 min-h-screen font-display selection:bg-primary/30">
            {/* Top Navigation Bar - Stitch Design */}
            <header className="sticky top-0 z-50 glass-panel border-b border-white/10 px-6 py-3 flex items-center justify-between rounded-none border-x-0 border-t-0">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-[0_0_10px_rgba(19,91,236,0.5)]">
                            <Zap className="w-5 h-5 fill-current" />
                        </div>
                        <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                            DevAI <span className="text-primary">SaaS</span>
                        </h1>
                    </div>
                    <nav className="hidden md:flex items-center gap-6">
                        <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Projects</a>
                        <a href="#" className="text-sm font-medium text-white transition-colors">Deployments</a>
                        <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Team</a>
                        <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Settings</a>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative hidden sm:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            className="bg-slate-800/50 border border-white/5 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary focus:border-primary w-64 text-white placeholder-slate-500 transition-all focus:bg-slate-800"
                            placeholder="Search operations..."
                            type="text"
                        />
                    </div>
                    <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 neon-glow-primary">
                        <Plus className="w-4 h-4" />
                        New Agent
                    </button>
                    <div
                        className="w-9 h-9 rounded-full bg-slate-700 border border-white/10 bg-cover bg-center"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAv-zsVaQDSs3AsH6yz7vC5_glgB9hHkHI19_rICx-m6Wn_EDLfXhb7d0IL6tECVxwkaeRxNg_sqjhjSZCs8MqBfxbUoSqQqajU3QH4oRWXT9WjRAINaZa0rvsr-vhzaShIKSlOFobxBWGIv_NOONxrz5hrM-KHAobYXzFQr2zNE_CF6954P-Mn13jxuyoIeSS7uj_sabTARcoLPtUr8nfuRRhfgcJYJdIDL85eSPFCq4TNk9vaPUHWT81yWh2u7jGAzKiFJjsDKkxa')" }}
                        aria-label="User profile"
                    ></div>
                </div>
            </header>

            <main className="max-w-[1440px] mx-auto p-6 md:p-8 animate-entry">
                {/* Page Header */}
                <div className="mb-8">
                    <h2 className="text-3xl font-black text-white tracking-tight mb-2">Dashboard Overview</h2>
                    <p className="text-slate-400">Automated repository maintenance and CI/CD optimization active.</p>
                </div>

                {children}
            </main>
        </div>
    );
};

export default Layout;

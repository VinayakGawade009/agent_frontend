import React from 'react';
import clsx from 'clsx';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen w-full flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
            {/* Background Decorative Elements */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/20 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/20 blur-[120px]" />
            </div>

            <div className="w-full max-w-7xl glass-panel rounded-3xl p-6 md:p-10 animate-fade-in">
                <header className="mb-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight">
                        Autonomous CI/CD Healing Agent
                    </h1>
                    <p className="text-lg text-slate-400">RIFT 2026 Hackathon Edition</p>
                </header>

                <main className="w-full space-y-8">
                    {children}
                </main>

                <footer className="mt-16 text-center text-slate-500 text-sm">
                    <p>© 2026 RIFT Organizers. Evaluation Dashboard.</p>
                </footer>
            </div>
        </div>
    );
};

export default Layout;

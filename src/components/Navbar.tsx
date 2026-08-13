import React from 'react';
import { ShoppingBag, Sparkles, History, HelpCircle, Database } from 'lucide-react';

interface NavbarProps {
  onOpenHistory: () => void;
  onOpenHowItWorks: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenHistory, onOpenHowItWorks }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-bold tracking-tight text-slate-900">SmartPrice</span>
                <span className="text-xs font-semibold px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-md border border-indigo-200/60 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-600" /> AI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">AI-Powered Deals Engine</p>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            <button
              onClick={onOpenHowItWorks}
              className="inline-flex items-center space-x-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-slate-500" />
              <span className="hidden sm:inline">How it Works</span>
            </button>

            <button
              onClick={onOpenHistory}
              className="inline-flex items-center space-x-1.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 px-3.5 py-2 rounded-lg transition-colors border border-slate-200"
            >
              <History className="w-4 h-4 text-slate-600" />
              <span>Saved History</span>
            </button>

            <div className="hidden md:flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200/80 rounded-full text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>SQLite Active</span>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

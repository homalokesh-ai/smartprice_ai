import React from 'react';
import { Link2, Cpu, BarChart2, Sparkles, X } from 'lucide-react';

interface HowItWorksProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const STEPS = [
    {
      num: '1',
      title: 'Paste Product URL',
      desc: 'Copy an Amazon or Flipkart product URL and paste it into SmartPrice AI.',
      icon: Link2
    },
    {
      num: '2',
      title: 'AI Identifies Product',
      desc: 'Gemini AI extracts title, brand, model, storage, and color specifications.',
      icon: Cpu
    },
    {
      num: '3',
      title: 'Compare Across Stores',
      desc: 'Our engine queries equivalent listings from Flipkart, Croma, Reliance Digital, and Amazon.',
      icon: BarChart2
    },
    {
      num: '4',
      title: 'Get Best-Value Deal',
      desc: 'Get an AI-generated natural language recommendation highlighting savings and trust scores.',
      icon: Sparkles
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-bold text-slate-900">How SmartPrice AI Works</h3>
            <p className="text-xs text-slate-500">4-Step AI Price Discovery & Matching Engine</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                    {step.num}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    <Icon className="w-4 h-4 text-indigo-600" />
                    {step.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-9">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer"
          >
            Got It, Let's Compare!
          </button>
        </div>

      </div>
    </div>
  );
};
